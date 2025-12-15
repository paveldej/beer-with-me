<template>
  <label class="container" v-bind="$attrs">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)"
    >
    <svg viewBox="0 0 512 512" height="1em" xmlns="http://www.w3.org/2000/svg" class="chevron-down">
      <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path>
    </svg>
  </label>
</template>

<script>
export default {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  // This ensures data-bs attributes don't automatically
  // stick to the root element if you want more control
  inheritAttrs: false
}
</script>

<style scoped>
.container {
  width: 3.5vw;
  min-width: 45px;
  height: 3.5vh;
  min-height: 45px;
  display: flex;
  position: absolute;
  cursor: pointer;
}

.container input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  top: 0;
  left: 0;
}

.container svg {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.container .chevron-down {
  transition: transform 0.5s ease;
}

.container input:checked ~ .chevron-down {
  transform: rotate(180deg);
}
</style>
