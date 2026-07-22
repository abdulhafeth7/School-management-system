<script setup lang="ts">
import { computed, useAttrs } from 'vue'

import BaseSpinner from '@/shared/design-system/Spinner'

import { DEFAULT_BUTTON_PROPS } from './button.constants'
import type { ButtonProps } from './button.types'

defineOptions({
  name: 'BaseButton',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ButtonProps>(), DEFAULT_BUTTON_PROPS)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const attrs = useAttrs()

const isDisabled = computed(() => {
  return props.disabled || props.loading
})

const classes = computed(() => [
  'base-button',

  `base-button--${props.variant}`,
  `base-button--${props.size}`,

  {
    'base-button--block': props.block,
    'base-button--rounded': props.rounded,
    'base-button--loading': props.loading,
  },
])

function handleClick(event: MouseEvent) {
  if (isDisabled.value) {
    event.preventDefault()
    return
  }

  emit('click', event)
}
</script>
<template>
  <button
    v-bind="attrs"
    :type="props.type"
    :class="classes"
    :disabled="isDisabled"
    :aria-disabled="isDisabled"
    :aria-busy="props.loading"
    @click="handleClick"
  >
    <span v-if="$slots.start" class="base-button__start">
      <slot name="start" />
    </span>

    <BaseSpinner v-if="props.loading" size="sm" class="base-button__spinner" />

    <span class="base-button__content">
      <slot />
    </span>

    <span v-if="$slots.end" class="base-button__end">
      <slot name="end" />
    </span>
  </button>
</template>
<style scoped lang="scss" src="./button.scss"></style>
