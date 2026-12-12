<script setup lang="ts">
// The pop-up button of the language menu.
//
// The menu is a <details> element, and the parent gives it real links through the default
// slot. Thus the menu works before this island hydrates, and without JavaScript. This
// component adds only what a <details> element does not do by itself.
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

const menu = useTemplateRef('menu')

function closeFromOutside (event: Event) {
  const details = menu.value!
  if (details.open && !details.contains(event.target as Node)) details.open = false
}

function onKeydown (event: KeyboardEvent) {
  const details = menu.value!
  if (event.key === 'Escape' && details.open) {
    details.open = false
    details.querySelector('summary')!.focus()
    return
  }
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!step) return
  // The arrow keys must not scroll the page.
  event.preventDefault()
  details.open = true
  const links = [...details.querySelectorAll('a')]
  // -1 when the button has the focus.
  const index = links.indexOf(document.activeElement as HTMLAnchorElement)
  const next = index < 0 && step < 0 ? links.length - 1 : (index + step + links.length) % links.length
  links[next].focus()
}

// A language link goes to the top of the page. With the `#section` of this page added,
// the visitor stays at the same section in the other language.
function keepSection (event: MouseEvent) {
  const link = (event.target as Element).closest('a')
  if (link) link.hash = location.hash
}

// `focusin` closes the menu when the Tab key moves the focus out of it. A `focusout`
// listener on the menu is not safe: Safari does not move the focus to a link on a click,
// so the menu would close before the click on a link is complete.
onMounted(() => {
  document.addEventListener('pointerdown', closeFromOutside)
  document.addEventListener('focusin', closeFromOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeFromOutside)
  document.removeEventListener('focusin', closeFromOutside)
})
</script>

<template>
  <details ref="menu" class="switcher" @keydown="onKeydown" @click="keepSection">
    <summary class="switcher__button">
      <slot name="current" />
      <svg class="switcher__arrows" width="7" height="12" viewBox="0 0 7 12" aria-hidden="true">
        <path d="M3.5 0 7 4.5H0zM3.5 12 0 7.5h7z" fill="currentColor" />
      </svg>
    </summary>
    <div class="switcher__sheet">
      <slot />
    </div>
  </details>
</template>

<style lang="scss" scoped>
@use '@/styles/tokens' as *;
@use '@/styles/mixins' as *;

.switcher {
  position: relative;
}

.switcher__button {
  @include letterpress;
  @include key($key, #000, $ink-strong, dark);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 30px;
  padding: 0 10px;
  border-radius: $radius;
  font: 0.8125rem/1.2 $font-ui;
  cursor: pointer;
  user-select: none;
  // These two rules remove the triangle of the <summary> element.
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &:focus-visible {
    @include focus-ring($gold);
  }

  .switcher[open] > & {
    @include pressed($key, dark);
  }
}

.switcher__sheet {
  position: absolute;
  inset-block-start: calc(100% + 6px);
  inset-inline-end: 0;
  min-width: 100%;
  padding: 4px 0;
  border: 1px solid rgba(#000, 0.5);
  border-radius: $radius;
  background: $key;
  box-shadow: 0 6px 16px rgba(#000, 0.4);
}
</style>
