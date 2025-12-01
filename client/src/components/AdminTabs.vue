<template>
  <div>
    <BTabs content-class="mt-3">
      <BTab title="bars" active>
        <BarTableAdmin />
      </BTab>
      <BTab title="users">
        <UserTableAdmin />
      </BTab>
      <BTab title="posts">
        <p>Posts</p>
      </BTab>
      <BTab title="reviews">
        <p>Reviews</p>
      </BTab>
    </BTabs>
  </div>
</template>

<script setup>
import BarTableAdmin from './BarTableAdmin.vue'
import UserTableAdmin from './UserTableAdmin.vue'
</script>

<style>

</style>
