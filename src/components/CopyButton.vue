<script setup lang="ts">
// A key that copies `text` to the clipboard.
//
// The key can do nothing without JavaScript. Thus it shows only after this island
// hydrates. Before that it keeps its place, so the page does not move.
//
// The parent gives the two labels as translated HTML through the slots. The default slot
// is the label of the key. The `done` slot is the label for two seconds after a copy.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ text: string }>()

const usable = ref(false)
const copied = ref(false)
let reset: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  // A page that does not come through HTTPS has no clipboard.
  usable.value = 'clipboard' in navigator
})

onBeforeUnmount(() => clearTimeout(reset))

async function copy () {
  await navigator.clipboard.writeText(props.text)
  copied.value = true
  clearTimeout(reset)
  reset = setTimeout(() => { copied.value = false }, 2000)
}
</script>

<template>
  <span class="copy" :class="{ 'copy--usable': usable }">
    <!-- The two labels are in the same grid cell, so the key has the width of the longer
         label and does not change its size. The name of the key for a screen reader stays
         the first label. The status element below tells the result. -->
    <button class="copy__key" type="button" @click="copy">
      <span :class="{ 'copy__label--off': copied }"><slot /></span>
      <span :class="{ 'copy__label--off': !copied }" aria-hidden="true"><slot name="done" /></span>
    </button>
    <span class="copy__status" role="status"><slot v-if="copied" name="done" /></span>
  </span>
</template>

<style lang="scss" scoped>
@use '@/styles/tokens' as *;
@use '@/styles/mixins' as *;

.copy {
  flex: none;
  visibility: hidden;
}

.copy--usable {
  visibility: visible;
}

// The key is on a code display, which is a dark surface.
.copy__key {
  @include letterpress;
  @include key($key, #000, $ink-strong, dark);
  display: inline-grid;
  place-items: center;
  min-height: 28px;
  padding: 0 12px;
  border-radius: $radius - 1px;
  font: bold 0.8125rem/1.2 $font-ui;
  cursor: pointer;

  > span {
    grid-area: 1 / 1;
  }

  &:focus-visible {
    @include focus-ring($gold);
  }
}

// Not `visibility: hidden`: that removes the label from the name of the key.
.copy__label--off {
  opacity: 0;
}

.copy__status {
  @include visually-hidden;
}
</style>
