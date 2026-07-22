<script setup lang="ts">
defineOptions({
  name: 'PlaygroundHeader',
})
</script>

<template>
  <header class="playground-header">
    <div class="playground-header__content">
      <p class="playground-header__eyebrow">School Management</p>

      <h1 class="playground-header__title">Design System</h1>

      <p class="playground-header__description">
        Component playground for building and testing reusable UI components.
      </p>
    </div>

    <div class="playground-header__meta">
      <span class="playground-header__version"> v1.0.0 </span>
    </div>
  </header>
</template>

<style scoped lang="scss" src="./playground-header.scss"></style>
