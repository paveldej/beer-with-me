<template>
  <div>
    <Alert :message="message" :variant="'info'" @close="message = ''" />
    <b-container fluid>
      <div class="interaction-elements">
        <button @click="openAddModal" class="button-add">+ Add New Post</button>
        <div>
          <input v-model="barId" placeholder="filter by bar id" class="input-barid"/>
          <button v-on:click="loadPosts" class="button-filter">filter</button>
        </div>
      </div>

        <!-- table with actions -->
        <BTable striped hover responsive :items="postItems" :fields="tableFields" id="post-table" class="table-posts">
        <!-- template for subscribers -->
        <template #cell(subscribers)="{ value }">
          <div class="subscriber-cell">
            <span v-if="!value || value.length === 0"> No subscribers </span>
            <span v-for="(subId, index) in value" :key="index">
              {{ subId }}
            </span>
          </div>
        </template>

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

      <div class="table-filters">
        <!-- pagination component -->
        <div class="table-filters-left">
          <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" aria-controls="post-table" class="pagination" />
        </div>
        <div class="table-filters-right">
          items per page:
          <BFormSelect v-model="perPage" :options="[
            { item: 1, name: '1' },
            { item: 2, name: '2' },
            { item: 4, name: '4' },
            { item: 8, name: '8' },
            { item: 20, name: '20' }
          ]" value-field="item" text-field="name" class="select-perpage" />
        </div>
      </div>
    </b-container>

    <!-- add/edit modal(popup) -->
    <BModal v-model="showModal" :title="isEditing ? 'Edit Post' : 'Add New Post'" @ok="handleSave" ok-title="Save">
      <form ref="form" @submit.stop.prevent="handleSave">
        <div class="mb-3">
          <label class="form-label">Bar ID</label>
          <input class="form-control" v-model="formData.bar_id" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Creator ID</label>
          <input class="form-control" v-model="formData.creator_id" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Description</label>
          <input class="form-control" v-model="formData.description" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Subscribers</label>

          <div v-for="(_, index) in formData.subscribers" :key="index">
            <input class="form-control" v-model="formData.subscribers[index]" required />
            <b-button variant="outline-danger" @click="removeSubscriber(index)">
              Delete
            </b-button>
          </div>

          <b-button size="sm" @click="addSubscriber">
            + Add Subscriber
          </b-button>
        </div>
      </form>
    </BModal>
  </div>
</template>

<script setup>
import {
  getBeerWithMes,
  addBeerWithMe,
  editBeerWithMe,
  deleteBeerWithMe
} from '@/services/BeerWithMeServices'

import { ref, onMounted, reactive, watch } from 'vue'
import Alert from './Alert.vue'

const postItems = ref([])
const message = ref('')
const showModal = ref(false)
const isEditing = ref(false)

const tableFields = [
  { key: 'bar_id', label: 'Bar ID', sortable: true },
  { key: 'creator_id', label: 'Creator ID', sortable: true },
  { key: 'description', label: 'Description' },
  { key: 'subscribers', label: 'Subscribers' },
  { key: 'actions', label: 'Actions' }
]

const currentPage = ref(1)
const perPage = ref(10)
const totalRows = ref(0)
const barId = ref('')

const formData = reactive({
  _id: null,
  bar_id: '',
  creator_id: '',
  description: '',
  subscribers: []
})

onMounted(() => {
  loadPosts()
})

// refresh table after changing current page
watch(currentPage, () => {
  loadPosts()
})

// refresh table after changing number of items per page
watch(perPage, () => {
  loadPosts()
})

// fetch posts
const loadPosts = () => {
  const params = {
    page: currentPage.value,
    limit: perPage.value,
    barId: barId.value
  }

  getBeerWithMes(params)
    .then((response) => {
      const payload = response.data

      if (Array.isArray(payload)) {
        postItems.value = payload
        totalRows.value = payload.length
      } else {
        postItems.value = payload.data || []

        if (payload.meta) {
          totalRows.value = payload.meta.totalItems
        }
      }
    })
    .catch((err) => {
      message.value = 'Failed to load posts'
      console.error(err)
    })
}

// helper function for subscriber input
const addSubscriber = () => {
  formData.subscribers.push('')
}

// helper function for subscriber input
const removeSubscriber = (index) => {
  formData.subscribers.splice(index, 1)
}

// open modal for adding
const openAddModal = () => {
  isEditing.value = false
  // Reset form data
  formData._id = null
  formData.creator_id = ''
  formData.bar_id = ''
  formData.description = ''
  formData.subscribers = []
  showModal.value = true
}

// open modal for editing
const openEditModal = (item) => {
  isEditing.value = true
  formData._id = item._id
  formData.creator_id = item.creator_id
  formData.bar_id = item.bar_id
  formData.description = item.description
  if (Array.isArray(item.subscribers)) {
    formData.subscribers = [...item.subscribers]
  } else {
    formData.subscribers = []
  }
  showModal.value = true
}

// handle udtade and create
const handleSave = () => {
  const cleanSubscribers = formData.subscribers.filter(
    (id) => id && id.trim() !== ''
  )

  const payload = {
    bar_id: formData.bar_id,
    creator_id: formData.creator_id,
    description: formData.description,
    subscribers: cleanSubscribers
  }

  if (isEditing.value) {
    editBeerWithMe(formData._id, payload)
      .then(() => {
        message.value = 'Post updated successfully'
        // refresh table
        loadPosts()
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to update a post'
      })
  } else {
    addBeerWithMe(payload)
      .then(() => {
        message.value = 'Post created successfully'
        loadPosts() // Refresh table
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to add a post'
      })
  }
}

// delete user by id
const handleDeleteById = (id) => {
  if (!confirm('Are you sure you want to delete this Post?')) {
    return
  }

  deleteBeerWithMe(id)
    .then(() => {
      message.value = 'Post deleted'
      // remove deleted item from array
      postItems.value = postItems.value.filter((post) => post._id !== id)
    })
    .catch((err) => {
      console.error(err)
      message.value = 'Failed to delete post'
    })
}
</script>

<style scoped>

:deep(.table-posts) {
  border-radius: 10px;
  background-color: transparent;
}

:deep(.table-posts th),
:deep(.table-posts td) {
  background-color: rgba(0, 0, 0, 0.5) !important;
  color: #b4befe !important;
}

:deep(.table-posts tbody tr:hover td) {
  background-color: rgba(0, 0, 0, 0.7) !important;
  color: #b4befe !important;
}

.interaction-elements {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: right;
  gap: 5px;
  margin-bottom: 5px;
}

.button-add,
.input-barid,
.button-edit,
.button-filter,
.button-delete {
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
}

.input-barid {
  color: #202030;
  margin-right: 5px;
}

.button-add {
  width: 150px;
  height: 40px;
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

.button-filter {
  color: #202030;
  background-color: #B4BEFE;
}

.button-filter:hover {
  color: #202030;
  background-color: #7888f0;
}

.subscriber-cell,
.action-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.table-filters {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-content: center;
  gap: 10px;
  margin-top: 10px;
  padding: 5px 10px;
  margin-left: 5%;
  margin-right: 5%;
}

.table-filters-right{
  width: 30%;
  display: flex;
  flex-direction: row;
  justify-content: right;
  gap: 5px;
}

.table-filters-left {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: left;
  gap: 5px;
}

.select-perpage {
  width: 10px;
  height: 28px;
  background-color: #b4befe;
  color: #202030;
}

.table-filters-left :deep(.page-link) {
  background-color: #ffffff;
  color: #202030;
  border: none;
}

.table-filters-left :deep(.page-item.active .page-link) {
  background-color: #B4BEFE;
  border-color: #7d83ad;
  color: #202030;
}

.table-filters-left :deep(.page-link:hover) {
  background-color: #353545;
  color: white;
}

.table-filters-left :deep(.page-item.disabled .page-link) {
  background-color: black;
  color: #B4BEFE;
  border-color: #7d83ad;
}
</style>
