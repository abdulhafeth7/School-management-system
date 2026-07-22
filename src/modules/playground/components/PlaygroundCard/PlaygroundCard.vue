<script setup lang="ts">
defineOptions({
  name: 'PlaygroundCard',
})

interface Props {
  title: string
}

defineProps<Props>()
</script>

<template>
  <article class="playground-card">
    <header class="playground-card__header">
      <h3>{{ title }}</h3>
    </header>

    <div class="playground-card__body">
      <slot />
    </div>
  </article>
</template>

<style scoped lang="scss" src="./playground-card.scss"></style>
