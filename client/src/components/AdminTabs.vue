<template>
  <div>
    <BTabs pills justified content-class="mt-3">
      <BTab title="bars" active>
        <BarTableAdmin />
      </BTab>
      <BTab title="users">
        <UserTableAdmin />
      </BTab>
      <BTab title="posts">
        <PostTableAdmin />
      </BTab>
      <BTab title="reviews">
        <ReviewsTableAdmin />
      </BTab>
    </BTabs>
  </div>
</template>

<script setup>
import BarTableAdmin from './BarTableAdmin.vue'
import UserTableAdmin from './UserTableAdmin.vue'
import ReviewsTableAdmin from './ReviewsTableAdmin.vue'
import PostTableAdmin from './PostTableAdmin.vue'
</script>

<style scoped>
.tabs-admin {
  color: #ffffff !important;
  border-color: transparent !important;
}
</style>
