import { useState } from 'react';
import MingcuteCheckFill from '~icons/mingcute/check-fill';
import MingcuteDownloadLine from '~icons/mingcute/download-2-line';
import MingcuteFileLine from '~icons/mingcute/file-line';

import { cn } from '@/contents/common/cn';

import { Frame, Hint, pill } from './ui';

const TODOS = [
  { title: 'Buy oat milk', done: true },
  { title: 'Fix the login bug', done: false },
  { title: 'Write the Alchemy post', done: false },
  { title: 'Call the dentist', done: true },
];

const STACKED = 2;

const fileName = (index: number) => (index === 0 ? 'todos.csv' : `todos (${index}).csv`);

export function TodoApp() {
  const [exportCount, setExportCount] = useState(0);

  return (
    <div className="w-full">
      <Frame
        title="todo.example.com"
        aside={
          <span
            aria-hidden
            className={cn(
              'relative grid size-6 place-items-center rounded-md transition-colors',
              exportCount > 0 ? 'bg-xbg text-xblue' : 'text-xghoststroke',
            )}
          >
            <MingcuteDownloadLine className="size-4" />
            {exportCount > 0 && (
              <span
                key={exportCount}
                className="absolute -top-1 -right-1 grid h-3.5 min-w-3.5 animate-in place-items-center rounded-full bg-xred px-1 text-[9px] leading-none font-bold text-white duration-200 zoom-in-50 motion-reduce:animate-none"
              >
                {exportCount}
              </span>
            )}
          </span>
        }
      >
        <div className="px-5 pt-4 pb-6 sm:px-6">
          <div className="flex items-center justify-between gap-4 pb-3">
            <span className="text-lg font-semibold">My todos</span>
            {exportCount === 0 && <Hint className="ml-auto max-sm:hidden">click me</Hint>}
            <button type="button" className={pill} onClick={() => setExportCount((n) => n + 1)}>
              <MingcuteDownloadLine className="size-4" />
              Export CSV
            </button>
          </div>
          <ul className="no-list m-0">
            {TODOS.map((todo) => (
              <li
                key={todo.title}
                className="flex items-center gap-3 border-b border-dashed border-xline py-2.5 last:border-b-0"
              >
                <span
                  aria-hidden
                  className={cn(
                    'grid size-5 place-items-center rounded-full border-[1.5px]',
                    todo.done ? 'border-xblue bg-xblue text-white' : 'border-xline',
                  )}
                >
                  {todo.done && <MingcuteCheckFill className="size-3" />}
                </span>
                <span className={cn(todo.done && 'text-xghoststroke line-through')}>{todo.title}</span>
              </li>
            ))}
          </ul>
        </div>
        {exportCount > 0 && (
          <div className="absolute right-3 -bottom-6 w-64 max-w-[calc(100%-1.5rem)] sm:-right-5">
            {Array.from({ length: Math.min(exportCount - 1, STACKED) }, (_, depth) => (
              <div
                key={depth}
                aria-hidden
                className="absolute inset-x-0 top-0 h-full rounded-xl border border-xline bg-blank shadow-sm"
                style={{ translate: `0 ${-(depth + 1) * 6}px`, scale: `${1 - (depth + 1) * 0.04}`, zIndex: -depth - 1 }}
              />
            ))}
            <div
              key={exportCount}
              className="relative flex animate-in items-center gap-3 rounded-xl border border-xline bg-blank p-3 shadow-lg duration-300 ease-out fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-xbg text-xblue">
                <MingcuteFileLine className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs">{fileName(exportCount - 1)}</span>
                  <MingcuteCheckFill className="size-3.5 shrink-0 text-xblue" />
                </span>
                <span className="h-1 overflow-hidden rounded-full bg-xbg">
                  <span className="block h-full animate-in rounded-full bg-xblue duration-700 ease-out slide-in-from-left-full motion-reduce:animate-none" />
                </span>
                <span className="text-[11px] text-xghoststroke">Done · just now</span>
              </span>
            </div>
          </div>
        )}
      </Frame>
      <div className="mt-8 mb-6 text-center text-xs text-xghoststroke" aria-live="polite">
        {exportCount === 0
          ? 'Press Export CSV a few times.'
          : `${exportCount === 1 ? '1 download, 1 new file.' : `${exportCount} downloads, ${exportCount} new files.`} The server builds the CSV from the database every time, and never saves it.`}
      </div>
    </div>
  );
}
