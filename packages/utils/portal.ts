/**
 * Vue 2 has no `<teleport>` primitive.
 *
 * Vue 3's `<teleport to="body">` re-parents the rendered markup somewhere else
 * in the document. The helpers below provide the small subset of that
 * behaviour the library needs: once an element has been rendered it can be
 * relocated into `document.body` (or any other target).
 *
 * The relocation is performed with `appendChild`, so the original position of
 * the element inside the component tree does not matter, and it is done from
 * `mounted()` – i.e. after Vue has created the element.
 */

/**
 * Move an element into `target` (`document.body` by default).
 *
 * Calling this repeatedly is safe: the element is only moved when it is not
 * already a child of the target.
 */
export function moveToBody(el: Element | null | undefined, target?: HTMLElement | null): void {
  if (!el) return;

  const host =
    target || (typeof document !== 'undefined' ? document.body : null);

  if (!host) return;
  if (el.parentNode === host) return;

  host.appendChild(el);
}
