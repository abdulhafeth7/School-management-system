<script setup lang="ts">
import { computed, useAttrs } from 'vue'

import {
  DEFAULT_SPINNER_COLOR,
  DEFAULT_SPINNER_LABEL,
  DEFAULT_SPINNER_SIZE,
} from './spinner.constants'

import type { SpinnerProps } from './spinner.types'

defineOptions({
  name: 'BaseSpinner',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SpinnerProps>(), {
  size: DEFAULT_SPINNER_SIZE,
  color: DEFAULT_SPINNER_COLOR,
  label: DEFAULT_SPINNER_LABEL,
})

const attrs = useAttrs()

const classes = computed(() => [
  'base-spinner',
  `base-spinner--${props.size}`,
  `base-spinner--${props.color}`,
])
</script>

<template>
  <span v-bind="attrs" :class="classes" :aria-label="props.label" aria-live="polite" role="status">
    <span class="base-spinner__circle" />
  </span>
</template>

<style scoped lang="scss">
.base-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.base-spinner__circle {
  width: 1em;
  height: 1em;

  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: currentColor;

  animation: spinner-rotate 0.8s linear infinite;
}

.base-spinner--xs {
  font-size: 12px;
}

.base-spinner--sm {
  font-size: 16px;
}

.base-spinner--md {
  font-size: 20px;
}

.base-spinner--lg {
  font-size: 28px;
}

.base-spinner--xl {
  font-size: 36px;
}

.base-spinner--primary {
  color: var(--color-primary);
}

.base-spinner--secondary {
  color: var(--color-secondary);
}

.base-spinner--success {
  color: var(--color-success);
}

.base-spinner--warning {
  color: var(--color-warning);
}

.base-spinner--danger {
  color: var(--color-danger);
}

@keyframes spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}
</style>
