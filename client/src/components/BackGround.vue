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

  background:
    radial-gradient(
      circle at top left,
      rgba(255, 120, 150, 0.4) 10%,
      transparent 50%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(120, 200, 255, 0.4) 10%,
      transparent 50%
    );

  pointer-events: none;
}
</style>
