export function blogPath(page = 1): string {
  const suffix = page === 1 ? '' : `${page}/`;
  return `/blog/${suffix}`;
}

export function tagPath(tag: string, page = 1): string {
  const suffix = page === 1 ? '' : `${page}/`;
  return `/blog/tag/${encodeURIComponent(tag)}/${suffix}`;
}

export function postPath(slug: string): string {
  return `/blog/${slug}/`;
}

// path は URL.pathname のまま
export function isPaginatedPath(path: string, type: 'blog' | 'tag'): boolean {
  const pathArr = path.split('/').filter((item) => item); // 最初と最後の '' を消すため
  if (!pathArr.includes('blog')) return false;

  let pageCandidate = Number(pathArr[pathArr.length - 1]);
  if (!Number.isInteger(pageCandidate)) pageCandidate = 1;

  switch (type) {
    case 'blog': {
      const expected = blogPath(pageCandidate);
      return expected === path;
    }
    case 'tag': {
      const tagCandidate = pathArr[pathArr.indexOf('tag') + 1];
      const expected = tagPath(tagCandidate, pageCandidate);
      return expected === path;
    }
  }
}
