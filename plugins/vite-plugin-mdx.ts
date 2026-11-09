import type { RendererRichOptions } from '@shikijs/twoslash';
import type { ShikiTransformer } from 'shiki';
import type { Plugin } from 'vite';

import mdxRollup from '@mdx-js/rollup';
import { transformerColorizedBrackets } from '@shikijs/colorized-brackets';
import rehypeShiki from '@shikijs/rehype';
import { transformerMetaHighlight, transformerMetaWordHighlight, transformerNotationDiff } from '@shikijs/transformers';
import { createTransformerFactory, rendererRich } from '@shikijs/twoslash';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { toHast } from 'mdast-util-to-hast';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { fromHtml } from 'hast-util-from-html';
import { render as renderDiagram } from 'pele';
import { createTwoslasher } from 'twoslash';
import ts from 'typescript-6';

type ElementContent = ReturnType<NonNullable<RendererRichOptions['renderMarkdown']>>[number];
type HastRoot = ReturnType<typeof fromHtml>;
type HastElement = Extract<HastRoot['children'][number], { type: 'element' }>;

const isMermaidBlock = (node: HastElement) => {
  const [code] = node.children;
  return (
    node.tagName === 'pre' &&
    code?.type === 'element' &&
    code.tagName === 'code' &&
    String(code.properties.className).split(/[ ,]/).includes('language-mermaid')
  );
};

/** Renders ```mermaid fences to inline SVG at build time, before Shiki would highlight them as code. */
const rehypeMermaid = () => (tree: HastRoot) => {
  let index = 0;
  const visit = (node: HastRoot | HastElement) => {
    for (const child of node.children) {
      if (child.type !== 'element') continue;
      if (!isMermaidBlock(child)) {
        visit(child);
        continue;
      }
      const source = (child.children[0] as HastElement).children.map((n) => ('value' in n ? n.value : '')).join('');
      const { svg } = renderDiagram(source, { idPrefix: `mermaid-${index++}-` });
      child.tagName = 'figure';
      child.properties = { className: ['mermaid-diagram'] };
      child.children = fromHtml(svg, { fragment: true, space: 'svg' }).children.filter(
        (n): n is HastElement => n.type === 'element',
      );
    }
  };
  visit(tree);
};

const renderMarkdown = (markdown: string) => {
  const mdast = fromMarkdown(markdown.replace(/\{@link ([^}]*)\}/g, '$1'), { mdastExtensions: [gfmFromMarkdown()] });
  const hast = toHast(mdast);
  return (hast.type === 'root' ? hast.children : [hast]).filter(
    (node): node is ElementContent => node.type === 'element' || node.type === 'text' || node.type === 'comment',
  );
};

const renderMarkdownInline = (markdown: string, context: string) => {
  const nodes = renderMarkdown(context === 'tag:param' ? markdown.replace(/^([\w$-]+)/, '`$1` ') : markdown);
  const [first] = nodes;
  return nodes.length === 1 && first?.type === 'element' && first.tagName === 'p' ? first.children : nodes;
};

function parseMetaProps(meta: string) {
  if (!meta) return null;
  const match = meta.match(/title="([^"]+)"/);
  if (!match) return null;
  return match[1];
}

const transformCodeblockTitle = (): ShikiTransformer => {
  return {
    name: '@custom/transformers:codeblock-title',
    root(hast) {
      if (!this.options.meta?.__raw) return hast;

      const title = parseMetaProps(this.options.meta.__raw);
      if (!title) return hast;

      const titleBlock = {
        type: 'element',
        tagName: 'div',
        properties: {
          'data-codeblock-title': '',
          style: this.pre.properties.style,
        },
        children: [{ type: 'text', value: title }],
      };

      this.root.children.unshift(titleBlock as (typeof this.root.children)[number]);

      return hast;
    },
  };
};

const transformCodeBackgroundVar = (): ShikiTransformer => ({
  name: '@custom/transformers:code-bg-var',
  pre(node) {
    const style = String(node.properties.style ?? '');
    const bg = style.match(/background-color:\s*([^;]+)/)?.[1];
    if (bg) node.properties.style = `${style};--code-bg:${bg}`;
  },
});

export function mdx(): Plugin {
  const { transform, ...plugin } = mdxRollup({
    remarkPlugins: [remarkFrontmatter, remarkGfm],
    rehypePlugins: [
      rehypeMermaid,
      [
        rehypeShiki,
        {
          defaultLanguage: 'plaintext',
          inline: 'tailing-curly-colon',
          theme: 'ayu-mirage',
          transformers: [
            createTransformerFactory(
              createTwoslasher({
                // twoslash is typed against the root `typescript` (v7, which has no JS API)
                tsModule: ts as never,
                tsLibDirectory: path.dirname(fileURLToPath(import.meta.resolve('typescript-6'))),
                compilerOptions: { moduleResolution: ts.ModuleResolutionKind.Bundler },
              }),
              rendererRich({ renderMarkdown, renderMarkdownInline }),
            )({
              twoslashOptions: {
                handbookOptions: {
                  noErrorValidation: true,
                },
              },
            }),
            transformerColorizedBrackets(),
            transformCodeBackgroundVar(),
            transformCodeblockTitle(),
            transformerMetaHighlight(),
            transformerMetaWordHighlight(),
            transformerNotationDiff({
              matchAlgorithm: 'v3',
            }),
          ],
        },
      ],
    ],
  });

  return {
    ...(plugin as Plugin),
    enforce: 'pre',
    transform: {
      // @mdx-js/rollup ignores the query, so `?raw` imports would otherwise be compiled too
      filter: { id: /\.mdx$/ },
      handler: transform,
    },
  };
}
