<template>
  <div>
    <BTabs class="tabs-admin">
      <BTab title="Bars" active>
        <BarTableAdmin />
      </BTab>
      <BTab title="Users">
        <UserTableAdmin />
      </BTab>
      <BTab title="Posts">
        <PostTableAdmin />
      </BTab>
      <BTab title="Reviews">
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
:deep(.nav) {
  display: flex;
  flex-direction: row;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.3);
  padding-bottom: 10px;
  margin: 0% 10%;
  border-radius: 5px;
  border: none;
}

:deep(.nav-link) {
  display: flex;
  justify-content: center;
  width: 100px;
  color: #202030;
  background-color: #F38BA8;
  border-radius: 5px;
  border: none;
  margin: 10px 10px;
}

:deep(.nav-link:hover) {
  display: flex;
  justify-content: center;
  width: 100px;
  background-color: #B4BEFE;
  color: #202030;
  border-radius: 5px;
  border: none;
}

:deep(.tab-content) {
  margin-top: 40px;
}
</style>
