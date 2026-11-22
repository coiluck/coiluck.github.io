// Live2D.astro の CSS 変数とスクリプトで共通の定数

// 腰から上を映す。モデル座標は上が正で、拡大なしだと stage の上端が約 +1、下端が約 -1
export const ZOOM = 1.4;
export const SHIFT_Y = -1.1;

// ジャンプで脚が切れないよう、canvas を stage の上下にはみ出させる（stage の高さに対する割合）
export const OVERDRAW = 0.15;
export const CANVAS_SCALE = 1 + 2 * OVERDRAW;

// 拡大なしで測った値。目の高さ（モデル座標）と、顔の中心から右端までの幅（stage の幅に対する割合）
const EYE_Y = 0.71;
const HEAD_HALF_W = 0.12;

// stage の中での顔の位置（割合）。視線、吹き出し、z の基準にする
export const FACE_X = 0.5;
export const FACE_Y = (1 - (ZOOM * EYE_Y + SHIFT_Y)) / 2;
export const HEAD_RIGHT = FACE_X + HEAD_HALF_W * ZOOM;
