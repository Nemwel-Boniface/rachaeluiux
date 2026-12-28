/** Restarts the `swap` entrance animation on an element, as the design does after changing an image. */
export function restartSwap(el: HTMLElement | null) {
  if (!el) return;
  el.classList.remove("swap");
  void el.offsetWidth;
  el.classList.add("swap");
}
