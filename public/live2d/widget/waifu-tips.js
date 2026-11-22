// chunk/index2.js（live2d-widget の Cubism 5 ランタイム）が import するロガーだけを用意する。
// ウィジェット本体は使わないので、warn と error だけをコンソールに出す。
export const l = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'error' || k === 'warn') console[k](...a); } });
