// DOM を触る処理はこれで包む
export function onEveryPage(fn: () => void): void {
  fn();
  document.addEventListener('astro:after-swap', fn);
}
