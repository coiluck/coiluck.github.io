// 移動の時間は Layout の ::view-transition-group(.post-morph)
const POST_MORPH_CLASS = 'post-morph';

// CSS の識別子なので数字から始められないし、使えない文字は - にする
export function postTransitionName(part: string, slug: string): string {
  return `post-${part}-${slug}`.replace(/[^\p{L}\p{N}_-]/gu, '-');
}

export function postTagTransitionName(tag: string, slug: string): string {
  return postTransitionName(`tag-${tag}`, slug);
}

// style 属性に入れる文字列
export function postMorphStyle(name: string): string {
  return `view-transition-name: ${name}; view-transition-class: ${POST_MORPH_CLASS}`;
}

// スクリプトから要素に付ける
export function applyPostMorph(el: HTMLElement, name: string): void {
  el.style.viewTransitionName = name;
  el.style.setProperty('view-transition-class', POST_MORPH_CLASS);
}
