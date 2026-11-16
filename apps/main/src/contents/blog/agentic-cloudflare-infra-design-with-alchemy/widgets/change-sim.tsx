import { useState } from 'react';
import MingcuteCheckFill from '~icons/mingcute/check-fill';
import MingcuteRefresh2Line from '~icons/mingcute/refresh-2-line';
import MingcuteRocketLine from '~icons/mingcute/rocket-line';

import { cn } from '@/contents/common/cn';

import { CodeWindow, enter, Hint, hl, Line, Section, termButton, termLink } from './ui';

type DiffLine = { n?: number; add?: boolean; code: string; plain?: boolean };

type File = { name: string; lines: DiffLine[] };

type Step = { label: string; action: string; say: string; files: File[] };

const add = (start: number, code: string): DiffLine[] =>
  code.split('\n').map((line, index) => ({ n: start + index, add: true, code: line }));

const out = (code: string): DiffLine[] => code.split('\n').map((line) => ({ code: line, plain: true }));

const STEPS: Step[] = [
  {
    label: 'App code',
    action: 'Write the app code',
    say: 'First the app: a binding in Env, a function that saves the CSV, and the download route.',
    files: [
      {
        name: 'src/env.ts',
        lines: [{ n: 1, code: 'export type Env = {' }, ...add(2, '  EXPORTS: R2Bucket;'), { n: 3, code: '};' }],
      },
      {
        name: 'src/exports.ts',
        lines: add(
          1,
          `export async function saveExport(env: Env, csv: string) {
  const key = \`\${crypto.randomUUID()}.csv\`;
  await env.EXPORTS.put(key, csv);
  return key;
}`,
        ),
      },
      {
        name: 'src/routes/download.ts',
        lines: [
          { n: 8, code: '  const saved = await getOwnedExport(env, user, id);' },
          ...add(
            9,
            `  const file = await env.EXPORTS.get(saved.key);
  if (!file) {
    return new Response('Export expired', { status: 410 });
  }
  return new Response(file.body);`,
          ),
        ],
      },
    ],
  },
  {
    label: 'Infra',
    action: 'Write the infra',
    say: 'Now the infra: a private bucket with a 7-day cleanup rule, connected to the API Worker.',
    files: [
      {
        name: 'infra/alchemy.run.ts',
        lines: [
          ...add(
            8,
            `const exportsStorage = Cloudflare.R2.Bucket('exports-storage', {
  lifecycleRules: [{
    id: 'delete-old-exports',
    deleteObjectsTransition: {
      condition: { type: 'Age', maxAge: 7 * 24 * 60 * 60 },
    },
  }],
});`,
          ),
          { n: 16, code: "export const beTodo = Cloudflare.Worker('be-todo', {" },
          { n: 17, code: "  main: '../src/api.ts'," },
          ...add(18, '  env: { EXPORTS: exportsStorage },'),
          { n: 19, code: '});' },
        ],
      },
    ],
  },
  {
    label: 'Plan',
    action: 'Run the plan',
    say: 'Typecheck and tests pass. The plan creates one bucket and updates one Worker, as we planned.',
    files: [
      {
        name: 'terminal',
        lines: out(`$ pnpm exec alchemy plan --stage staging
+ exports-storage   R2 Bucket   create
~ be-todo           Worker      update
1 to create, 1 to update, 0 to delete`),
      },
    ],
  },
  {
    label: 'Deploy',
    action: 'Continue',
    say: "I stop here, because deploying is your call. Press Deploy when you're happy with the diff and the plan.",
    files: [
      {
        name: 'terminal',
        lines: out(`$ pnpm exec alchemy deploy --stage staging
+ exports-storage   created
~ be-todo           updated
Deployed to staging`),
      },
    ],
  },
];

const LINE_MS = 60;

const lineClass = (line: DiffLine) => {
  if (line.plain && line.code.startsWith('+')) return 'text-(--code-add)';
  if (line.plain && line.code.startsWith('~')) return 'text-(--code-warn)';
  if (line.plain && line.code.startsWith('$')) return 'text-(--code-dim)';
  return undefined;
};

function Files({ files }: { files: File[] }) {
  let index = 0;
  return files.map((file) => (
    <Section key={file.name} name={file.name}>
      {file.lines.map((line, lineIndex) => (
        <div key={lineIndex} className={enter} style={{ animationDelay: `${index++ * LINE_MS}ms` }}>
          <Line n={line.plain ? undefined : line.n} state={line.add ? 'add' : undefined}>
            {line.plain ? <span className={lineClass(line)}>{line.code}</span> : hl(line.code)}
          </Line>
        </div>
      ))}
    </Section>
  ));
}

export function ChangeSim() {
  const [step, setStep] = useState(-1);
  const [deployed, setDeployed] = useState(false);

  const current = STEPS[step];
  const atDeploy = step === STEPS.length - 1;
  const next = STEPS[step + 1];

  const reset = () => {
    setStep(-1);
    setDeployed(false);
  };

  return (
    <div className="my-6 w-full">
      <CodeWindow
        title={
          <span className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Steps">
            {STEPS.map((item, index) => {
              const active = index === step && !deployed;
              const done = index < step || deployed;
              return (
                <span
                  key={item.label}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'inline-flex items-center gap-1 transition-colors duration-200',
                    active ? 'text-(--code-warn)' : done ? 'text-(--code-add)' : 'text-(--code-dim)',
                  )}
                >
                  {done ? <MingcuteCheckFill className="size-3" /> : <span>{index + 1}.</span>}
                  {item.label}
                </span>
              );
            })}
          </span>
        }
        aside={
          step >= 0 && (
            <button type="button" className={termLink} onClick={reset}>
              <MingcuteRefresh2Line className="size-3.5" />
              Reset
            </button>
          )
        }
      >
        <div key={`${step}-${deployed}`} className={cn(enter, 'flex gap-2 px-4 pt-3 pb-1 whitespace-normal')}>
          <span aria-hidden className={cn('select-none', deployed && 'text-(--code-add)')}>
            ⏺
          </span>
          <span>
            {deployed
              ? 'Done. The new bucket and the Worker update are live on staging.'
              : current
                ? current.say
                : 'Claude has the design. Step through the change it makes.'}
          </span>
        </div>

        {current && (!atDeploy || deployed) && <Files key={`${step}-files`} files={current.files} />}

        <div className="flex items-center justify-end gap-2 px-4 pt-3">
          {step === -1 && <Hint tone="dark">start here</Hint>}
          {atDeploy && !deployed && <Hint tone="dark">your call</Hint>}
          {next && (
            <button type="button" className={termButton} onClick={() => setStep(step + 1)}>
              {next.action}
            </button>
          )}
          {atDeploy && !deployed && (
            <button type="button" className={termButton} onClick={() => setDeployed(true)}>
              <MingcuteRocketLine className="size-3.5" />
              Deploy
            </button>
          )}
        </div>
      </CodeWindow>
    </div>
  );
}
