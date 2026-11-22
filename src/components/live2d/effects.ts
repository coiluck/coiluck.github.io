// モデルの外側の演出（吹き出し、z、♡、登場のジャンプ）
import { HEAD_RIGHT, FACE_Y } from './framing';
import type { Motion } from './motions';

const BUBBLE_MS = 2000;

// セリフと zzz
export function createCues(stage: HTMLElement, bubble: HTMLElement, bubbleText: HTMLElement) {
  let bubbleTimer: number | undefined;
  let timers: number[] = [];

  const say = (text: string) => {
    bubbleText.textContent = text;
    bubble.classList.add('is-shown');
    clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => bubble.classList.remove('is-shown'), BUBBLE_MS);
  };

  // 頭の右上あたりから浮かべる
  const zzz = () => {
    const el = document.createElement('span');
    el.className = 'live2d-zzz';
    el.textContent = 'z';
    el.style.left = `${(HEAD_RIGHT - 0.08) * 100 + Math.random() * 6}%`;
    el.style.top = `${(FACE_Y - 0.12) * 100 + Math.random() * 4}%`;
    el.style.fontSize = `${13 + Math.random() * 8}px`;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  };

  return (m: Motion) => {
    timers.forEach(clearTimeout);
    timers = m.lines.map(([at, text]) => window.setTimeout(() => say(text), at * 1000));
    if (m.zzz) {
      const [from, to] = m.zzz;
      for (let t = from; t < to; t += 0.45) timers.push(window.setTimeout(zzz, t * 1000));
    }
  };
}

// タップした位置から ♡ を散らす
export function burst(stage: HTMLElement, ev: PointerEvent) {
  const r = stage.getBoundingClientRect();
  const chars = ['♡', '♥', '✦'];
  for (let k = 0; k < 7; k++) {
    const el = document.createElement('span');
    el.className = 'live2d-fx';
    el.textContent = chars[k % chars.length];
    const a = (Math.PI * 2 * k) / 7 + Math.random() * .6;
    const dist = 40 + Math.random() * 30;
    el.style.left = `${ev.clientX - r.left}px`;
    el.style.top = `${ev.clientY - r.top}px`;
    el.style.setProperty('--dx', `${Math.cos(a) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(a) * dist - 24}px`);
    el.style.setProperty('--rot', `${(Math.random() - .5) * 60}deg`);
    el.style.fontSize = `${12 + Math.random() * 10}px`;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

// 登場のジャンプ。モーションは体を曲げるだけなので、跳ぶ動きは canvas ごと動かして作る。
// prefers-reduced-motion のときは跳ばない
export function jumpIn(actor: HTMLElement): Promise<void> {
  actor.classList.remove('is-pre');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  const jump = actor.animate([
    { offset: 0,    transform: 'translateY(102%)' },
    { offset: 0.08, transform: 'translateY(102%)', easing: 'cubic-bezier(.2, .9, .35, 1)' },
    { offset: 0.45, transform: 'translateY(-3%)', easing: 'cubic-bezier(.55, 0, .9, .45)' },
    { offset: 0.75, transform: 'translateY(0) scale(1, 1)', easing: 'ease-out' },
    { offset: 0.82, transform: 'translateY(0) scale(1.02, .965)', easing: 'ease-in-out' },
    { offset: 0.92, transform: 'translateY(-1.2%) scale(.995, 1.01)', easing: 'ease-in-out' },
    { offset: 1,    transform: 'translateY(0) scale(1, 1)' },
  ], { duration: 1000 });
  return jump.finished.then(() => {}, () => {});
}
