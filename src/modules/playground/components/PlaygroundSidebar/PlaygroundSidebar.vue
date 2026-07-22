<script setup lang="ts">
defineOptions({
  name: 'PlaygroundSidebar',
})

interface NavigationItem {
  id: string
  title: string
}

const items: NavigationItem[] = [
  { id: 'buttons', title: 'Buttons' },
  { id: 'inputs', title: 'Inputs' },
  { id: 'cards', title: 'Cards' },
  { id: 'badges', title: 'Badges' },
  { id: 'avatars', title: 'Avatars' },
  { id: 'checkboxes', title: 'Checkboxes' },
  { id: 'radios', title: 'Radios' },
  { id: 'switches', title: 'Switches' },
  { id: 'selects', title: 'Selects' },
  { id: 'modals', title: 'Modals' },
  { id: 'tables', title: 'Tables' },
]
</script>

<template>
  <nav class="playground-sidebar">
    <h3 class="playground-sidebar__title">Components</h3>

    <ul class="playground-sidebar__list">
      <li v-for="item in items" :key="item.id">
        <a class="playground-sidebar__link" :href="`#${item.id}`">
          {{ item.title }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss" src="./playground-sidebar.scss"></style>
