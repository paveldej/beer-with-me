<template>
  <div>
    <Alert :message="message" :variant="'info'" @close="message = ''" />

    <b-container fluid>
      <div class="interaction-elements">
        <button @click="openAddModal" class="button-add"> + Add New Review </button>
      </div>

      <!-- table with actions -->
      <BTable striped hover responsive :items="reviewItems" :fields="tableFields" class="table-reviews">
        <!-- custom content for 'actions' cell -->
        <template #cell(actions)="{ item }">
          <div class="action-cell">
            <button @click="openEditModal(item)" class="button-edit"> Edit Description </button>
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
      :title="isEditing ? 'Edit Review' : 'Add New Review'"
      @ok="handleSave"
      ok-title="Save"
    >
      <form ref="form" @submit.stop.prevent="handleSave">
        <div class="mb-3">
          <label class="form-label">Bar ID</label>
          <input
            class="form-control"
            v-model="formData.bar_id"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Creator ID</label>
          <input
            class="form-control"
            v-model="formData.creator_id"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Rating</label>
          <BFormSelect
              v-model="formData.rating"
              :options="[
                        { item: 1, name: '1' },
                        { item: 2, name: '2' },
                        { item: 3, name: '3' },
                        { item: 4, name: '4' },
                        { item: 5, name: '5' }
                        ]"
              class="mb-3"
              value-field="item"
              text-field="name"
              />
        </div>

        <div class="mb-3">
          <label class="form-label">Description</label>
          <input class="form-control" type="text" v-model="formData.description" required />
        </div>
      </form>
    </BModal>
  </div>
</template>

<script setup>
import { getReviews, deleteReview, updateReview, addBarReview } from '@/services/BarReviewsServices'
import { ref, onMounted, reactive } from 'vue'
import Alert from './Alert.vue'

const reviewItems = ref([])
const message = ref('')
const showModal = ref(false)
const isEditing = ref(false)

const tableFields = [
  { key: 'bar_id', label: 'Bar ID', sortable: true },
  { key: 'creator_id', label: 'Creator ID', sortable: true },
  { key: 'rating', label: 'Rating', sortable: true },
  { key: 'description', label: 'Description' },
  { key: 'actions', label: 'Actions' }
]

const formData = reactive({
  _id: null,
  bar_id: '',
  creator_id: '',
  rating: 1,
  description: false
})

onMounted(() => {
  loadReviews()
})

// fetch reviews
const loadReviews = () => {
  getReviews()
    .then((response) => {
      if (Array.isArray(response.data)) {
        reviewItems.value = response.data
      } else {
        reviewItems.value = response.data.reviews || []
      }
    })
    .catch((err) => {
      message.value = 'Failed to load reviews'
      console.error(err)
    })
}

// open modal for adding
const openAddModal = () => {
  isEditing.value = false
  // Reset form data
  formData._id = null
  formData.bar_id = ''
  formData.creator_id = ''
  formData.rating = ''
  formData.description = ''
  showModal.value = true
}

// open modal for editing
const openEditModal = (item) => {
  isEditing.value = true
  formData._id = item._id
  formData.bar_id = item.bar_id
  formData.creator_id = item.creator_id
  formData.rating = item.rating
  formData.description = item.description
  showModal.value = true
}

// handle uptade and create
const handleSave = () => {
  if (isEditing.value) {
    updateReview(formData._id, formData)
      .then(() => {
        message.value = 'Review updated successfully'
        // refresh table
        loadReviews()
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to update a review'
      })
  } else {
    // create a body for request
    const payload = {
      bar_id: formData.bar_id,
      creator_id: formData.creator_id,
      rating: formData.rating,
      description: formData.description
    }

    addBarReview(formData.bar_id, payload)
      .then(() => {
        message.value = 'Review created successfully'
        loadReviews() // Refresh table
        showModal.value = false
      })
      .catch((err) => {
        console.error(err)
        message.value = 'Failed to add a review'
      })
  }
}

// delete review by id
const handleDeleteById = (id) => {
  if (!confirm('Are you sure you want to delete this review?')) {
    return
  }

  deleteReview(id)
    .then(() => {
      message.value = 'Review deleted'
      // remove deleted item from array
      reviewItems.value = reviewItems.value.filter((review) => review._id !== id)
    })
    .catch((err) => {
      console.error(err)
      message.value = 'Failed to delete review'
    })
}
</script>

<style scoped>
:deep(.table-reviews) {
  border-radius: 10px;
  background-color: transparent;
}

:deep(.table-reviews th),
:deep(.table-reviews td) {
  background-color: rgba(0, 0, 0, 0.5) !important;
  color: #B4BEFE !important;
}

:deep(.table-reviews tbody tr:hover td) {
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
  padding: 2px 5px;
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
