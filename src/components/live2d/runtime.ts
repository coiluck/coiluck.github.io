// live2d-widget（Cubism 5 版）のランタイム public/live2d/widget/chunk/index2.js を読み込んで動かす
import { ZOOM, SHIFT_Y, CANVAS_SCALE, FACE_X, FACE_Y } from './framing';

const CORE_URL = 'https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js';
const RUNTIME_URL = '/live2d/widget/chunk/index2.js';
const MODEL_URL = '/live2d/model/yukiguma/【雪熊企划】雪熊少女.model3.json';

// 顔からこれだけ（px）離れると、だいたいそっちを向ききる
const REACH_X = 600;
const REACH_Y = 400;

export interface Live2DModel {
  startMotion(group: string, no: number, priority: number, ...rest: unknown[]): number;
  getModel(): unknown;
  _userTimeSeconds: number;
}
interface Subdelegate {
  getLive2DManager(): { _models: { at(i: number): Live2DModel | undefined } } | undefined;
  getCanvas(): HTMLCanvasElement;
  onResize(): void;
  _view: { _viewMatrix: { scale(x: number, y: number): void; translate(x: number, y: number): void } };
}
interface AppDelegate {
  initialize(): void;
  changeModel(url: string): void;
  run(): void;
  transformOffset(ev: MouseEvent): { x: number; y: number };
  subdelegates: { at(i: number): Subdelegate | undefined };
}

// モデルを表示して、描画が始まったら返す（canvas は #live2d）
export async function startRuntime(stage: HTMLElement): Promise<Live2DModel> {
  if (!('Live2DCubismCore' in window)) await loadScript(CORE_URL);
  // public のファイルを Vite に解決させないよう、URL は実行時に組み立てる
  const runtimeUrl = new URL(RUNTIME_URL, location.origin).href;
  const { AppDelegate } = await import(/* @vite-ignore */ runtimeUrl);

  const app: AppDelegate = new AppDelegate();
  app.initialize();
  const sub = app.subdelegates.at(0);
  if (sub) patchResize(sub);
  patchGaze(app, stage);
  app.changeModel(MODEL_URL);
  app.run();
  return waitForModel(app);
}

function patchResize(sub: Subdelegate) {
  const applyFraming = () => {
    sub._view._viewMatrix.scale(ZOOM / CANVAS_SCALE, ZOOM / CANVAS_SCALE);
    sub._view._viewMatrix.translate(0, SHIFT_Y / CANVAS_SCALE);
  };
  const origResize = sub.onResize.bind(sub);
  sub.onResize = () => {
    const canvas = sub.getCanvas();
    if (canvas.clientWidth === 0 || canvas.clientHeight === 0) return;
    origResize();
    applyFraming();
  };
  applyFraming();
}

function patchGaze(app: AppDelegate, stage: HTMLElement) {
  app.transformOffset = (ev) => {
    const r = stage.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return { x: 0, y: 0 };
    const dx = ev.clientX - (r.left + r.width * FACE_X);
    const dy = ev.clientY - (r.top + r.height * FACE_Y);
    // 画面は下が正、モデルは上が正
    return { x: Math.tanh(dx / REACH_X), y: -Math.tanh(dy / REACH_Y) };
  };
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`failed to load ${src}`));
    document.head.appendChild(s);
  });
}

// テクスチャがそろうまで update() は何もしないので、時間が進み始めたら準備完了とみなす
function waitForModel(app: AppDelegate) {
  return new Promise<Live2DModel>((resolve) => {
    const t0 = performance.now();
    const tick = () => {
      const m = app.subdelegates.at(0)?.getLive2DManager()?._models?.at(0);
      const ready = m && m.getModel() && (m._userTimeSeconds > 0 || performance.now() - t0 > 30000);
      if (ready) resolve(m);
      else requestAnimationFrame(tick);
    };
    tick();
  });
}
