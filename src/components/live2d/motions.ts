// モーションとセリフ
// group と no は model3.json の Motions の並びに合わせてる
export interface Motion {
  group: 'Entrance' | 'Idle' | 'TapBody';
  no: number;
  lines: [number, string][]; // [開始からの秒数, セリフ]
  zzz?: [number, number]; // z を出す区間（秒）
}

export const MOTIONS = {
  enter: { group: 'Entrance', no: 0, lines: [[1.25, 'やっほー！']] },
  hum:   { group: 'Idle',     no: 0, lines: [[0, 'ふんふん♪']] },
  look:  { group: 'Idle',     no: 1, lines: [[4.6, '…ん？　あ、きみだ！']] },
  doze:  { group: 'Idle',     no: 2, lines: [[0.3, 'ふぁ…'], [6.25, 'はっ！'], [7.4, 'ね、ねてないよ…？']], zzz: [4.8, 6.1] },
  shy:   { group: 'TapBody',  no: 0, lines: [[0, 'わっ！？'], [1.7, 'え、えへへ…']] },
  happy: { group: 'TapBody',  no: 1, lines: [[0, 'えへへ、もっとなでて〜♡']] },
} satisfies Record<string, Motion>;

export type MotionKey = keyof typeof MOTIONS;

// タップするたびに順番に出す
export const TAP_REACTIONS: MotionKey[] = ['shy', 'happy'];

export function findMotion(group: string, no: number): Motion | undefined {
  return Object.values(MOTIONS).find((m) => m.group === group && m.no === no);
}
