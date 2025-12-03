<template>
  <div>
    <BAlert
      v-model="show"
      :variant="variant"
      dismissible
    >
      {{ message }}
    </BAlert>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  variant: {
    type: String,
    default: 'info'
  }
})

const emit = defineEmits(['close'])

const show = computed({
  get() {
    // Show alert if message exists
    return !!props.message
  },
  set(value) {
    if (!value) {
      emit('close')
    }
  }
})
</script>

<style scoped>
</style>
