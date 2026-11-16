import { useState } from 'react';
import MingcuteCornerDownLeftFill from '~icons/mingcute/corner-down-left-fill';
import MingcuteRefresh2Line from '~icons/mingcute/refresh-2-line';

import { cn } from '@/contents/common/cn';

import { CodeWindow, enter, Hint, termButton, termLink } from './ui';

const PROMPT =
  'Let users download a CSV export they made before. Keep the files private and delete them after a week. Read the app and infra first, then suggest the smallest change.';

const code = 'text-(--code-cyan)';

const PLAN = [
  {
    title: 'Add an R2 bucket',
    how: (
      <>
        Call it <span className={code}>exports-storage</span>. Keep it private, with a lifecycle rule that deletes files
        after 7 days.
      </>
    ),
    files: ['infra/alchemy.run.ts'],
  },
  {
    title: 'Connect it to the be-todo Worker',
    how: (
      <>
        Pass the bucket into the Worker's <span className={code}>env</span> as <span className={code}>EXPORTS</span>,
        and add it to the app's <span className={code}>Env</span> type.
      </>
    ),
    files: ['infra/alchemy.run.ts', 'src/env.ts'],
  },
  {
    title: 'Save and send the CSV',
    how: 'Save each export to the bucket. The download route sends it back after the existing login check.',
    files: ['src/exports.ts', 'src/routes/download.ts'],
  },
];

const STEP_MS = 450;
const THINK_MS = 700;

const delay = (index: number) => ({ animationDelay: `${THINK_MS + index * STEP_MS}ms` });

const Dot = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn('select-none', className)}>
    ⏺
  </span>
);

export function AgentChat() {
  const [run, setRun] = useState(0);
  const sent = run > 0;

  return (
    <div className="my-6 w-full">
      <CodeWindow
        title="claude"
        aside={
          sent && (
            <button type="button" className={termLink} onClick={() => setRun(0)}>
              <MingcuteRefresh2Line className="size-3.5" />
              Reset
            </button>
          )
        }
      >
        <div key={run} className="flex flex-col gap-3 px-4 pt-3 whitespace-normal">
          {sent ? (
            <>
              <div className={cn(enter, 'flex gap-2 text-(--code-dim)')}>
                <span aria-hidden>&gt;</span>
                <span>{PROMPT}</span>
              </div>
              <div className={cn(enter, 'flex gap-2')} style={{ animationDelay: '250ms' }}>
                <Dot className="text-(--code-add)" />
                <span>
                  Read <span className="text-(--code-dim)">src/</span> and{' '}
                  <span className="text-(--code-dim)">infra/</span>
                </span>
              </div>
              <div className={cn(enter, 'flex gap-2')} style={delay(0)}>
                <Dot />
                <span>You need one new resource and two small app changes:</span>
              </div>
              {PLAN.map((step, index) => (
                <div key={step.title} className={cn(enter, 'flex gap-2 pl-5')} style={delay(index + 1)}>
                  <span className="text-(--code-warn)">{index + 1}.</span>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-(--code-warn)">{step.title}</span>
                    <span>{step.how}</span>
                    <span className="text-(--code-dim)">{step.files.join(', ')}</span>
                  </div>
                </div>
              ))}
              <div className={cn(enter, 'flex gap-2')} style={delay(PLAN.length + 1)}>
                <Dot />
                <span>No new Worker, and no database change. Should I start?</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3 rounded-md border border-(--code-ln) p-3 sm:flex-row sm:items-end">
              <div className="flex flex-1 gap-2">
                <span aria-hidden className="text-(--code-dim)">
                  &gt;
                </span>
                <span>{PROMPT}</span>
              </div>
              <span className="flex items-center gap-2 self-end">
                <Hint tone="dark" className="max-sm:hidden">
                  send it
                </Hint>
                <button type="button" className={termButton} onClick={() => setRun((n) => n + 1)}>
                  <MingcuteCornerDownLeftFill className="size-3.5" />
                  Send
                </button>
              </span>
            </div>
          )}
        </div>
      </CodeWindow>
    </div>
  );
}
