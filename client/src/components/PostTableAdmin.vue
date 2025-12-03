<template>
  <div>
    <Alert :message="message" :variant="'info'" @close="message = ''" />
    <b-container fluid>
      <div>
        <b-button @click="openAddModal"> + Add New Post </b-button>
      </div>

      <!-- table with actions -->
      <BTable striped hover responsive :items="postItems" :fields="tableFields" id="post-table">
        <!-- template for subscribers -->
        <template #cell(subscribers)="{ value }">
          <div>
            <span v-if="!value || value.length === 0">
              No subscribers
            </span>
            <span v-for="(subId, index) in value" :key="index">
              {{ subId }}
            </span>
          </div>
        </template>

        <!-- custom content for 'actions' cell -->
        <template #cell(actions)="{ item }">
          <div>
            <b-button size="sm" @click="openEditModal(item)"> Edit </b-button>
            <b-button size="sm" @click="handleDeleteById(item._id)">
              Delete
            </b-button>
          </div>
        </template>
      </BTable>

      <div>
        <!-- pagination component -->
        <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" aria-controls="post-table" />
        <input v-model="barId" type="text" placeholder="filter by bar id">
        <b-button v-on:click="loadPosts">filter</b-button>
        <h4>items per page</h4>
        <BFormSelect v-model="perPage" :options="[
          { item: 1, name: '1' },
          { item: 2, name: '2' },
          { item: 4, name: '4' },
          { item: 8, name: '8' },
          { item: 20, name: '20' }
        ]" value-field="item" text-field="name" />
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
