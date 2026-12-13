<script setup lang="ts">
// A key that copies `text` to the clipboard.
//
// The key can do nothing without JavaScript. Thus it shows only after this island
// hydrates. Before that it keeps its place, so the page does not move.
//
// The key shows a sign, not a word, so it has the same size in each language. The parent
// gives the two texts for a screen reader as translated HTML through the slots. The
// default slot is the name of the key. The `done` slot is the status after a copy.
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
    <button class="copy__key" type="button" @click="copy">
      <span class="copy__name"><slot /></span>
      <!-- Two sheets of paper. For two seconds after a copy: a check mark. -->
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path v-if="copied" d="m3.5 8.5 3 3 6-7" />
        <template v-else>
          <rect x="2.75" y="5.75" width="7.5" height="7.5" rx="1.5" />
          <path d="M5.75 5.75v-1.5a1.5 1.5 0 0 1 1.5-1.5h4.5a1.5 1.5 0 0 1 1.5 1.5v4.5a1.5 1.5 0 0 1-1.5 1.5h-1.5" />
        </template>
      </svg>
    </button>
    <span class="copy__status" role="status"><slot v-if="copied" name="done" /></span>
  </span>
</template>

<style lang="scss" scoped>
@use '@/styles/tokens' as *;
@use '@/styles/mixins' as *;

// The field of the key gives the space around it.
.copy {
  display: flex;
  flex: none;
  visibility: hidden;
}

.copy--usable {
  visibility: visible;
}

// A small neutral key. It is a control of the field, so it is not as tall as the field.
.copy__key {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 1px solid $line-strong;
  border-radius: $radius-small;
  background: $control;
  color: $text;
  cursor: pointer;

  // The target of the key is larger than the key: the full height of the field.
  &::after {
    content: '';
    position: absolute;
    inset: -#{$space-2};
  }

  // A touch screen keeps the hover state after a tap.
  @media (hover: hover) {
    &:hover {
      background: $control-hover;
    }
  }

  &:active {
    background: $surface;
  }
}

.copy__name,
.copy__status {
  @include visually-hidden;
}
</style>
