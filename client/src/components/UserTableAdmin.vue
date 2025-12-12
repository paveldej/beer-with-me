<template>
  <div>
    <Alert :message="message" :variant="'info'" @close="message = ''" />
    <b-container fluid>
      <div class="interaction-elements">
        <button @click="openAddModal" class="button-add">+ Add New User</button>
      </div>

      <!-- table with actions -->
      <BTable
        striped
        hover
        responsive
        :items="userItems"
        :fields="tableFields"
        class="table-users"
      >
        <!-- custom content for 'actions' cell -->
        <template #cell(actions)="{ item }">
          <div class="action-cell">
            <button @click="openEditModal(item)" class="button-edit">
              Edit
            </button>
            <button @click="handleDeleteById(item._id)" class="button-delete">
              Delete
            </button>
          </div>
        </template>
      </BTable>
    </b-container>

    <!-- add/edit modal(popup) -->
    <BModal
      v-model="showModal"
      :title="isEditing ? 'Edit User' : 'Add New User'"
      @ok="handleSave"
      ok-title="Save"
    >
      <form ref="form" @submit.stop.prevent="handleSave">
        <div class="mb-3">
          <label class="form-label">First Name</label>
          <input
            class="form-control"
            v-model="formData.name.first_name"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Last Name</label>
          <input
            class="form-control"
            v-model="formData.name.last_name"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">email</label>
          <input class="form-control" v-model="formData.email" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Phone Number</label>
          <input
            class="form-control"
            v-model="formData.phone_number"
            required
          />
        </div>
        <div v-if="!isEditing" class="mb-3">
          <label class="form-label">Password</label>
          <input class="form-control" v-model="formData.password" required />
        </div>
        <div v-if="!isEditing" class="mb-3">
          <label class="form-label">Is Admin</label>
          <BFormSelect
            v-model="formData.is_admin"
            :options="[
              { item: true, name: 'yes' },
              { item: false, name: 'no' }
            ]"
            class="mb-3"
            value-field="item"
            text-field="name"
          />
        </div>
      </form>
    </BModal>
  </div>
</template>

<script setup>
import {
  getUsers,
  addUser,
  deleteUser,
  putUser
} from '@/services/UsersServices'

import { ref, onMounted, reactive } from 'vue'
import Alert from './Alert.vue'

const userItems = ref([])
const message = ref('')
const showModal = ref(false)
const isEditing = ref(false)

const tableFields = [
  { key: 'name.first_name', label: 'First Name', sortable: true },
  { key: 'name.last_name', label: 'Last Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'phone_number', label: 'Phone Number', sortable: true },
  { key: 'is_admin', label: 'Is Admin', sortable: true },
  { key: 'actions', label: 'Actions' }
]

const formData = reactive({
  _id: null,
  name: {
    first_name: '',
    last_name: ''
  },
  email: '',
  phone_number: '',
  password: '',
  is_admin: false
})

onMounted(() => {
  loadUsers()
})

// fetch users
const loadUsers = () => {
  getUsers()
    .then((response) => {
      if (Array.isArray(response.data)) {
        userItems.value = response.data
      } else {
        userItems.value = response.data.users || []
      }
    })
    .catch((err) => {
      message.value = 'Failed to load users'
      console.error(err)
    })
}

// open modal for adding
const openAddModal = () => {
  isEditing.value = false
  // Reset form data
  formData._id = null
  formData.name = { first_name: '', last_name: '' }
  formData.email = ''
  formData.password = ''
  formData.phone_number = ''
  formData.is_admin = ''
  showModal.value = true
}

// open modal for editing
const openEditModal = (item) => {
  isEditing.value = true
  formData._id = item._id
  if (item.name) {
    formData.name = item.name
  }

  formData.email = item.email
  formData.phone_number = item.phone_number
  showModal.value = true
}

// handle udtade and create
const handleSave = () => {
  if (isEditing.value) {
    // update user
    putUser(formData._id, {
      name: formData.name,
      email: formData.email,
      phone_number: formData.phone_number
    })
      .then(() => {
        message.value = 'User updated successfully'
        // refresh table
        loadUsers()
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to update a user'
      })
  } else {
    // create user
    addUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone_number: formData.phone_number,
      is_admin: formData.is_admin
    })
      .then(() => {
        message.value = 'User created successfully'
        loadUsers() // Refresh table
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to add a user'
      })
  }
}

// delete user by id
const handleDeleteById = (id) => {
  if (!confirm('Are you sure you want to delete this user?')) {
    return
  }

  deleteUser(id)
    .then(() => {
      message.value = 'User deleted'
      // remove deleted item from array
      userItems.value = userItems.value.filter((user) => user._id !== id)
    })
    .catch((err) => {
      console.error(err)
      message.value = 'Failed to delete user'
    })
}
</script>

<style scoped>
:deep(.table-users) {
  border-radius: 10px;
  background-color: transparent;
}

:deep(.table-users th),
:deep(.table-users td) {
  background-color: rgba(0, 0, 0, 0.5) !important;
  color: #b4befe !important;
}

:deep(.table-users tbody tr:hover td) {
  background-color: rgba(0, 0, 0, 0.7) !important;
  color: #b4befe !important;
}

.interaction-elements {
  display: flex;
  flex-direction: row;
  justify-content: right;
  gap: 5px;
  margin-bottom: 5px;
}

.button-add,
.button-edit,
.button-delete {
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
}

.button-add {
  background-color: #34eb40;
  color: #202030;
}

.button-add:hover {
  background-color: #2bbd35;
  color: #202030;
}

.button-delete {
  background-color: #eb1a1a;
}

.button-delete:hover {
  background-color: #b51212;
}

.button-edit {
  background-color: #356df0;
}

.button-edit:hover {
  background-color: #2a56bd;
}

.action-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}
</style>
