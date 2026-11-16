import { useId } from 'react';
import { createHighlighterCoreSync } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import typescript from 'shiki/langs/typescript.mjs';

import { codeTheme } from '@/constants/code-theme';
import { cn } from '@/contents/common/cn';

const highlighter = createHighlighterCoreSync({
  themes: [codeTheme],
  langs: [typescript],
  engine: createJavaScriptRegexEngine(),
});

const windowStyle = {
  '--code-bg': codeTheme.bg,
  '--code-fg': codeTheme.fg,
  '--code-raised': codeTheme.colors?.['editorWidget.background'] ?? codeTheme.bg,
  '--code-dim': codeTheme.colors?.['descriptionForeground'] ?? codeTheme.fg,
  '--code-ln': codeTheme.colors?.['editorLineNumber.foreground'] ?? codeTheme.fg,
  '--code-focus': codeTheme.colors?.['focusBorder'] ?? codeTheme.fg,
  '--code-add': codeTheme.colors?.['terminal.ansiGreen'] ?? codeTheme.fg,
  '--code-del': codeTheme.colors?.['terminal.ansiRed'] ?? codeTheme.fg,
  '--code-warn': codeTheme.colors?.['terminal.ansiYellow'] ?? codeTheme.fg,
  '--code-mark': codeTheme.colors?.['editorWarning.foreground'] ?? codeTheme.fg,
  '--code-cyan': codeTheme.colors?.['terminal.ansiCyan'] ?? codeTheme.fg,
  '--code-blue': codeTheme.colors?.['terminal.ansiBlue'] ?? codeTheme.fg,
  colorScheme: codeTheme.type,
};

export function hl(code: string) {
  return highlighter.codeToTokens(code, { lang: 'ts', theme: codeTheme.name }).tokens.flatMap((line, index) => [
    ...(index > 0 ? ['\n'] : []),
    ...line.map((token) => (
      <span
        key={token.offset}
        style={{
          color: token.color,
          fontStyle: token.fontStyle && token.fontStyle & 1 ? 'italic' : undefined,
          fontWeight: token.fontStyle && token.fontStyle & 2 ? 'bold' : undefined,
          textDecoration: token.fontStyle && token.fontStyle & 4 ? 'underline' : undefined,
        }}
      >
        {token.content}
      </span>
    )),
  ]);
}

export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const id = useId();
  const index = options.findIndex((option) => option.value === value);

  return (
    <div className="flex max-w-full min-w-0 flex-col gap-1.5">
      <span className="text-xs leading-snug text-xghoststroke" id={`${id}-label`}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        className="relative inline-grid auto-cols-fr grid-flow-col rounded-[10px] bg-xbg p-[3px] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-xblue"
        style={{ '--count': options.length, '--index': index }}
      >
        <span
          aria-hidden
          className="absolute inset-y-[3px] left-[3px] w-[calc((100%-6px)/var(--count))] translate-x-[calc(var(--index)*100%)] rounded-[7px] bg-blank shadow-sm transition-transform duration-240 ease-out motion-reduce:transition-none"
        />
        {options.map((option) => (
          <label
            key={option.value}
            data-on={option.value === value || undefined}
            className="relative cursor-pointer px-3.5 py-1 text-center text-[13px] leading-snug text-xghoststroke transition-colors select-none data-on:text-xstroke"
          >
            <input
              type="radio"
              name={id}
              className="sr-only"
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}

export const pill =
  'inline-flex cursor-pointer shrink-0 items-center gap-1.5 rounded-lg bg-xblue px-3 py-1.5 text-sm leading-none font-medium text-white transition-[scale,background-color] duration-150 ease-out hover:bg-xstroke focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xblue active:scale-97';

export const termButton =
  'inline-flex cursor-pointer shrink-0 items-center gap-1.5 rounded-md bg-(--code-warn) px-3 py-1 font-mono text-xs text-(--code-bg) transition-[scale,opacity] duration-150 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--code-focus) active:scale-97';

export const termLink =
  'inline-flex cursor-pointer items-center gap-1 text-(--code-dim) transition-colors hover:text-(--code-fg) focus-visible:outline-2 focus-visible:outline-(--code-focus)';

export const enter = 'animate-in fade-in slide-in-from-bottom-1 fill-mode-both duration-300 motion-reduce:animate-none';

export const Hint = ({
  children,
  tone = 'light',
  className,
}: {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) => (
  <span
    aria-hidden
    className={cn(
      'pointer-events-none inline-flex animate-in items-center gap-1 font-serif text-sm italic duration-500 select-none fade-in motion-reduce:animate-none',
      tone === 'dark' ? 'text-(--code-warn)' : 'text-xblue',
      className,
    )}
  >
    {children}
    <svg
      viewBox="0 0 32 16"
      className="h-3.5 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 4c8 8 18 9 27 5" />
      <path d="M23 5l6 4-6 3" />
    </svg>
  </span>
);

export const Frame = ({
  title,
  aside,
  children,
}: {
  title: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="relative my-6 w-full rounded-xl border border-xline bg-blank text-sm text-xstroke shadow-sm">
    <div className="flex min-h-10 items-center gap-3 border-b border-xline px-4">
      <span className="flex gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-xred" />
        <span className="size-2.5 rounded-full bg-xyellow" />
        <span className="size-2.5 rounded-full bg-xcyan" />
      </span>
      <span className="font-mono text-xs text-xghoststroke">{title}</span>
      {aside && <span className="ml-auto">{aside}</span>}
    </div>
    {children}
  </div>
);

export const CodeWindow = ({
  title,
  aside,
  children,
}: {
  title: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div
    className="overflow-hidden rounded-md bg-(--code-bg) font-mono text-[13px] leading-[1.7] text-(--code-fg)"
    style={windowStyle}
  >
    <div className="flex justify-between gap-3 border-b-2 border-dashed border-(--code-warn)/50 px-4 py-3 text-xs leading-snug">
      <span>{title}</span>
      {aside && <span className="text-right text-(--code-dim)">{aside}</span>}
    </div>
    <div className="@container [scrollbar-width:thin] [scrollbar-color:var(--code-ln)_transparent] overflow-x-auto pt-1 pb-3">
      {children}
    </div>
  </div>
);

export const Section = ({ name, children }: { name?: React.ReactNode; children: React.ReactNode }) => (
  <div className="border-t border-(--code-fg)/7 first:border-t-0">
    {name ? <div className="px-4 pt-3 pb-0.5 text-xs text-(--code-dim)">{name}</div> : <div className="h-2" />}
    {children}
  </div>
);

const lineState = {
  add: 'bg-(--code-add)/10 [&>:first-child]:text-(--code-add)',
  del: 'bg-(--code-del)/10 [&>:first-child]:text-(--code-del) [&>:last-child]:opacity-55',
  fold: '[&>:first-child]:text-(--code-dim)',
};

export const Line = ({
  n,
  state,
  children,
}: {
  n?: React.ReactNode;
  state?: keyof typeof lineState;
  children?: React.ReactNode;
}) => (
  <div
    className={cn(
      'grid w-full grid-cols-[3ch_minmax(0,1fr)] gap-x-[2ch] pr-4 pl-3 whitespace-pre',
      state && lineState[state],
    )}
  >
    <span className="text-right text-(--code-ln) select-none">{n}</span>
    <span>{children}</span>
  </div>
);

export const Layer = ({ on, children }: { on: boolean; children: React.ReactNode }) => (
  <div
    inert={!on}
    className={cn(
      'transition-[opacity,filter] duration-200 [grid-area:1/1] motion-reduce:transition-none',
      !on && 'pointer-events-none opacity-0 blur-[3px]',
    )}
  >
    {children}
  </div>
);
