<script setup></script>

<template>
  <div class="background-layout"></div>
</template>

<style scoped>
.background-layout {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;

  background: #1e1e2f;
  overflow: hidden;
}

.background-layout::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  pointer-events: none;
}
</style>
