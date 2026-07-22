<script setup lang="ts">
import PlaygroundHeader from '../PlaygroundHeader'
</script>

<template>
  <div class="playground-layout">
    <PlaygroundHeader />

    <div class="playground-layout__body">
      <aside class="playground-layout__sidebar">
        <slot name="sidebar" />
      </aside>

      <main class="playground-layout__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss" src="./playground-layout.scss"></style>
