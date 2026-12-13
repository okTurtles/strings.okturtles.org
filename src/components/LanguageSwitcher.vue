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
// The menu closes before the browser follows the link. The link to the current language
// with the same `#section` only scrolls the page, and the back/forward cache gives back
// a page as the visitor left it, so the menu would stay open in the two cases.
function followLanguageLink (event: MouseEvent) {
  const link = (event.target as Element).closest('a')
  if (!link) return
  link.hash = location.hash
  menu.value!.open = false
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
  <details ref="menu" class="switcher" @keydown="onKeydown" @click="followLanguageLink">
    <summary class="switcher__button">
      <slot name="current" />
      <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
        <path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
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

// A quiet control, as a link of the bar: no edge, and a faint face below the pointer.
.switcher__button {
  display: flex;
  align-items: center;
  gap: $space-2;
  min-height: 36px;
  padding-inline: $space-3;
  border-radius: $radius-small;
  color: $text-soft;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  // These two rules remove the triangle of the <summary> element.
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  // A touch screen keeps the hover state after a tap.
  @media (hover: hover) {
    &:hover {
      background: $control;
      color: $text;
    }
  }

  .switcher[open] > & {
    background: $control;
    color: $text;
  }
}

.switcher__sheet {
  @include sheet;
  position: absolute;
  inset-block-start: calc(100% + #{$space-2});
  inset-inline-end: 0;
  min-width: 100%;
}
</style>
