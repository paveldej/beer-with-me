<script setup></script>

<template>
  <div class="background-layout"></div>
</template>

<style scoped>

:root {
  --dark-bg: #445069;
  --darker-bg: #252B48;
  --lighter-bg: #F7E987;
  --light-bg: #5B9A8B;
}

.background-layout {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;

  background: var(--darker-bg);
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
