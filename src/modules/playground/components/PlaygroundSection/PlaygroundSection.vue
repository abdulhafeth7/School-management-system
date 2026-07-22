<script setup lang="ts">
defineOptions({
  name: 'PlaygroundSection',
})

interface Props {
  id?: string
  title: string
  description?: string
}

defineProps<Props>()
</script>

<template>
  <section :id="id" class="playground-section">
    <header class="playground-section__header">
      <h2 class="playground-section__title">
        {{ title }}
      </h2>

      <p v-if="description" class="playground-section__description">
        {{ description }}
      </p>
    </header>

    <div class="playground-section__content">
      <slot />
    </div>
  </section>
</template>

<style scoped lang="scss" src="./playground-section.scss"></style>
