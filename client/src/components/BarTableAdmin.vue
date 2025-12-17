<template>
  <div>
    <Alert :message="message" :variant="'info'" @close="message = ''" />
    <b-container fluid>
      <div class="interaction-elements">
        <button @click="openAddModal" class="button-add">+ Add New Bar</button>
        <button @click="handleDeleteAll" class="button-delete">
          Delete All Bars
        </button>
      </div>

      <!-- table with actions -->
      <BTable
        striped
        hover
        responsive
        :items="barItems"
        :fields="tableFields"
        class="table-bars"
      >
        <!-- custom content for 'actions' cell -->
        <template #cell(actions)="{ item }">
          <div class="action-cell">
            <button @click="openEditModal(item)" class="button-edit">Edit</button>
            <button @click="handleDeleteById(item._id)" class="button-delete">
              Delete
            </button>
          </div>
        </template>

        <template #cell(location)="{ value }">
          <div>
            <span> Lng: {{ value.coordinates[0] }} </span>
          </div>

          <div>
            <span> Lat: {{ value.coordinates[1] }} </span>
          </div>
        </template>
      </BTable>

        <div class="table-filters-left">
          <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" aria-controls="table-bars" class="pagination" />
        </div>
    </b-container>

    <!-- add/edit modal(popup) -->
    <BModal
      v-model="showModal"
      :title="isEditing ? 'Edit Bar' : 'Add New Bar'"
      @ok="handleSave"
      ok-title="Save"
    >
      <form ref="form" @submit.stop.prevent="handleSave">
        <div class="mb-3">
          <label class="form-label">Bar Name</label>
          <input class="form-control" v-model="formData.name" required />
        </div>
        <div class="mb-3">
          <label class="form-label">City</label>
          <input
            class="form-control"
            v-model="formData.address.city"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Street</label>
          <input
            class="form-control"
            v-model="formData.address.street"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">House Number</label>
          <input
            class="form-control"
            v-model="formData.address.house_number"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Zip Code</label>
          <input
            class="form-control"
            v-model="formData.address.zip_code"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Longitude</label>
          <input
            class="form-control"
            v-model="formData.location.coordinates[0]"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Latitude</label>
          <input
            class="form-control"
            v-model="formData.location.coordinates[1]"
            required
          />
        </div>
      </form>
    </BModal>
  </div>
</template>

<script setup>
import {
  getAllBars,
  postBar,
  putBar,
  deleteBarById,
  deleteAllBars,
  getBarById
} from '@/services/barService'
import { ref, onMounted, reactive, watch } from 'vue'
import Alert from './Alert.vue'

const barItems = ref([])
const message = ref('')
const showModal = ref(false)
const isEditing = ref(false)
const linkDelete = ref('')

const currentPage = ref(1)
const perPage = ref(10)
const totalRows = ref(0)

const tableFields = [
  { key: 'name', label: 'Bar Name', sortable: true },
  { key: 'address.city', label: 'City', sortable: true },
  { key: 'address.street', label: 'Street' },
  { key: 'address.house_number', label: 'House number' },
  { key: 'address.zip_code', label: 'Zip code' },
  { key: 'location', label: 'Location' },
  { key: 'actions', label: 'Actions' }
]

const formData = reactive({
  _id: null,
  name: '',
  address: {
    city: '',
    street: '',
    zip_code: '',
    house_number: ''
  },
  location: {
    type: 'Point',
    coordinates: new Array(2)
  }
})

onMounted(() => {
  loadBars()
})

watch(currentPage, () => {
  loadBars()
})

// fetch bars
const loadBars = () => {
  getAllBars({ page: currentPage.value, limit: perPage })
    .then((res) => {
      if (Array.isArray(res.data.data)) {
        barItems.value = res.data.data
        totalRows.value = res.data.meta.totalItems
      } else {
        barItems.value = res.data.data.bars || []
        totalRows.value = res.data.meta.totalItems
      }
    })
    .catch((err) => {
      message.value = 'Failed to load bars'
      console.error(err)
    })
}

// open modal for adding
const openAddModal = () => {
  isEditing.value = false
  // Reset form data
  formData._id = null
  formData.name = ''
  formData.address = { city: '', street: '', zip_code: '', house_number: '' }
  formData.location = {
    type: 'Point',
    coordinates: new Array(2)
  }
  showModal.value = true
}

// open modal for editing
const openEditModal = (item) => {
  isEditing.value = true
  formData._id = item._id
  formData.name = item.name

  if (item.address) {
    formData.address = item.address
  }

  if (item.location) {
    formData.location = item.location
  }
  showModal.value = true
}

// handle udtade and create
const handleSave = () => {
  if (isEditing.value) {
    putBar(formData._id, formData)
      .then(() => {
        message.value = 'Bar updated successfully'
        // refresh table
        loadBars()
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to update a bar'
      })
  } else {
    // create a body for request
    const payload = {
      name: formData.name,
      address: formData.address,
      location: formData.location
    }

    postBar(payload)
      .then(() => {
        message.value = 'Bar created successfully'
        loadBars() // Refresh table
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to add a bar'
      })
  }
}

// delete bar by id
const handleDeleteById = (id) => {
  if (!confirm('Are you sure you want to delete this bar?')) {
    return
  }

  getBarById(id)
    .then((response) => {
      linkDelete.value = response._links.delete.href
      console.log(linkDelete.value)
      return deleteBarById(id, linkDelete.value)
    })
    .then(() => {
      message.value = 'Bar deleted'
      // remove deleted item from array
      barItems.value = barItems.value.filter((bar) => bar._id !== id)
    })
    .catch((err) => {
      console.error(err)
      message.value = 'Failed to delete'
    })
}

// delete all bars
const handleDeleteAll = () => {
  if (!confirm('Are you sure you want to delete all bars?')) {
    return
  }

  deleteAllBars()
    .then(() => {
      message.value = 'Bars have been deleted'
      // remove deleted item from array
      barItems.value = []
    })
    .catch((err) => {
      console.error(err)
      message.value = 'Failed to delete'
    })
}
</script>

<style scoped>
:deep(.table-bars) {
  border-radius: 10px;
  background-color: transparent;
}

:deep(.table-bars th),
:deep(.table-bars td) {
  background-color: rgba(0, 0, 0, 0.5) !important;
  color: #B4BEFE !important;
}

:deep(.table-bars tbody tr:hover td) {
  background-color: rgba(0, 0, 0, 0.7) !important;
  color: #B4BEFE !important;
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

.table-filters-left {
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
