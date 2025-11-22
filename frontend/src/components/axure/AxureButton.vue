<template>
  <button 
    class="axure-button"
    :class="buttonClasses"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: 'primary' | 'default'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'default',
  size: 'medium',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => {
  return [
    `axure-button-${props.type}`,
    `axure-button-${props.size}`,
    {
      'axure-button-disabled': props.disabled
    }
  ]
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped>
@import '@/styles/tokens/index.scss';

.axure-button {
  font-family: $font-family-primary;
  border-radius: $border-radius-md;
  cursor: pointer;
  transition: opacity 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  outline: none;
}

/* 类型样式 */
.axure-button-primary {
  background-color: $color-primary;
  color: $color-text-white;
}

.axure-button-primary:hover {
  opacity: 0.8;
}

.axure-button-primary:active {
  opacity: 1;
}

.axure-button-default {
  background-color: $color-bg-card;
  color: $color-text-secondary;
  border: 1px solid $color-border-light;
}

.axure-button-default:hover {
  background-color: #f2f2f2;
}

/* 尺寸样式 */
.axure-button-small {
  height: $height-input-small;
  padding: 0 $spacing-md;
  font-size: $font-size-xs;
}

.axure-button-medium {
  height: $height-button;
  padding: 0 $spacing-md;
  font-size: $font-size-sm;
}

.axure-button-large {
  height: $height-button-large;
  padding: 0 $spacing-lg;
  font-size: $font-size-lg;
}

/* 禁用状态 */
.axure-button-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
