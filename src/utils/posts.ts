import { fromMarkdown } from 'mdast-util-from-markdown';

import type { Heading, InlineNode } from '@/types/post';

export const HEADING_REGEX = /^#+\s+/;

export const normalizeTitle = (title: string): string => {
  return title
    .replaceAll(' ', '-')
    .replaceAll(/[^\dA-Za-z\u3000-\u303F\u3041-\u3096\u30A1-\u30FC\u4E00-\u9FFF\uAC00-\uD7AF-]/g, '')
    .replaceAll('--', '-')
    .replace(/-$/, '')
    .replace(/^-/, '')
    .trim()
    .toLowerCase();
};

export const postTransitionName = (slug: string, part: string) => normalizeTitle(`post-${slug}-${part}`);

type MarkdownNode = Omit<InlineNode, 'offset' | 'children'> & {
  position?: { start: { offset?: number } };
  children?: MarkdownNode[];
};

const toInlineNodes = (nodes: MarkdownNode[]): InlineNode[] =>
  nodes.map(({ type, value, position, children }) => ({
    type,
    offset: position?.start.offset,
    value,
    children: children && toInlineNodes(children),
  }));

export const getHeading = (line: string): Heading => {
  const text = line.replace(HEADING_REGEX, '');
  const [paragraph] = fromMarkdown(text).children;
  return {
    id: normalizeTitle(line),
    text,
    nodes: toInlineNodes(paragraph?.type === 'paragraph' ? paragraph.children : [{ type: 'text', value: text }]),
    level: line.split(/\s/).shift()?.length ?? 1,
  };
};

export const getHeadings = (content: string) => {
  return content
    .split('\n')
    .filter((line) => line.match(HEADING_REGEX))
    .map(getHeading);
};
