// Live2D.astro の CSS 変数とスクリプトで共通の定数

// stage の縦横比（高さ / 幅）。1 なら stage の上端がモデル座標で約 1.09 になり、モデルの canvas の上端まで映る
export const STAGE_RATIO = 1;

// 腰（WAIST_Y）を stage の下端に合わせ、座標の 1 を stage の幅の UNIT_PER_WIDTH 倍で映す。
// 縦横比を変えても、モデルの大きさと下端からの位置は変わらない
const WAIST_Y = 0.0714;
const UNIT_PER_WIDTH = 0.98;
export const ZOOM = (2 * UNIT_PER_WIDTH) / STAGE_RATIO;
export const SHIFT_Y = -1 - ZOOM * WAIST_Y;

// ジャンプで脚が切れないよう、canvas を stage の上下にはみ出させる（stage の高さに対する割合）
export const OVERDRAW = 0.15;
export const CANVAS_SCALE = 1 + 2 * OVERDRAW;

// モデル座標で測った値。目の高さと、顔の中心から右端までの幅
const EYE_Y = 0.71;
const HEAD_HALF_W = 0.171;

// stage の中での顔の位置（割合）。視線、吹き出し、z の基準にする
export const FACE_X = 0.5;
export const FACE_Y = (1 - (ZOOM * EYE_Y + SHIFT_Y)) / 2;
export const HEAD_RIGHT = FACE_X + HEAD_HALF_W * UNIT_PER_WIDTH;
