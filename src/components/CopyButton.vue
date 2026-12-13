<script setup lang="ts">
// A key that copies `text` to the clipboard.
//
// The key can do nothing without JavaScript. Thus it shows only after this island
// hydrates. Before that it keeps its place, so the page does not move.
//
// The key shows a sign, not a word, so it has the same size in each language. The parent
// gives the two texts for a screen reader as translated HTML through the slots. The
// default slot is the name of the key. The `done` slot is the status after a copy.
//
// The browser can refuse the write (no permission in a frame, some Brave settings). The
// key then selects the command of its field (`CommandField.astro`), so the visitor can
// copy it by hand.
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const props = defineProps<{ text: string }>()

const root = useTemplateRef('root')
const usable = ref(false)
const copied = ref(false)
// It shows or hides the status. Only one is pending at a time.
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  // A page that does not come through HTTPS has no clipboard.
  usable.value = 'clipboard' in navigator
})

onBeforeUnmount(() => clearTimeout(timer))

async function copy () {
  try {
    await navigator.clipboard.writeText(props.text)
  } catch {
    const command = root.value!.closest('.command')?.querySelector('code')
    if (command) getSelection()?.selectAllChildren(command)
    return
  }
  clearTimeout(timer)
  if (!copied.value) {
    showCopied()
    return
  }
  // A live region speaks only a change, and a change of the status and its return in one
  // task can be lost. Thus a copy while the status shows clears it, and shows it again
  // after a short time, so a screen reader speaks each copy.
  copied.value = false
  timer = setTimeout(showCopied, 100)
}

function showCopied () {
  copied.value = true
  timer = setTimeout(() => { copied.value = false }, 2000)
}
</script>

<template>
  <span ref="root" class="copy" :class="{ 'copy--usable': usable }">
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
