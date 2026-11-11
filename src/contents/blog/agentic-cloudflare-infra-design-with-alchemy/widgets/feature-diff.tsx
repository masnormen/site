import { useState } from 'react';

import { CodeWindow, hl, Layer, Line, Section, Segmented } from './ui';

type RequestId = 'add' | 'month' | 'strict';

type InfraLocation = 'repo' | 'dashboard';

type DiffLine = { n?: number; s?: 'add' | 'del'; code: string };

type FileDiff = { name: string; infra?: boolean; lines: DiffLine[] };

type Request = { label: string; prompt: string; files: FileDiff[]; plan: React.ReactNode; note?: string };

const added = (start: number, code: string): DiffLine[] =>
  code.split('\n').map((line, index) => ({ n: start + index, s: 'add', code: line }));

const REQUESTS: Record<RequestId, Request> = {
  add: {
    label: 'Add exports',
    prompt: 'keep CSV exports for a week',
    files: [
      {
        name: 'src/env.ts',
        lines: [
          { n: 1, code: 'export type Env = {' },
          { n: 2, code: '  DB: Hyperdrive;' },
          { n: 3, s: 'add', code: '  EXPORTS: R2Bucket;' },
          { n: 4, code: '};' },
        ],
      },
      {
        name: 'src/exports.ts',
        lines: added(
          1,
          `import type { Env } from './env';

export async function saveExport(env: Env, csv: string) {
  const key = \`\${crypto.randomUUID()}.csv\`;
  await env.EXPORTS.put(key, csv);
  return key;
}`,
        ),
      },
      {
        name: 'infra/alchemy.run.ts',
        infra: true,
        lines: [
          { n: 3, code: `import type { Env } from '../src/env';` },
          { n: 4, code: '' },
          ...added(
            5,
            `const exportsStorage = Cloudflare.R2.Bucket('exports-storage', {
  lifecycleRules: [
    {
      id: 'delete-old-exports',
      deleteObjectsTransition: {
        condition: { type: 'Age', maxAge: 7 * 24 * 60 * 60 },
      },
    },
  ],
});
`,
          ),
          { n: 16, code: `export const beTodo = Cloudflare.Worker('be-todo', {` },
          { n: 17, code: `  main: '../src/api.ts',` },
          { s: 'del', code: '  env: { DB: db },' },
          { n: 18, s: 'add', code: '  env: { DB: db, EXPORTS: exportsStorage },' },
          { n: 19, code: '});' },
        ],
      },
    ],
    plan: (
      <>
        <span className="text-(--code-add)">+</span> exports-storage{' '}
        <span className="text-(--code-dim)">create R2 bucket</span>
        {'\n'}
        <span className="text-(--code-warn)">~</span> be-todo{' '}
        <span className="text-(--code-dim)">add binding EXPORTS</span>
      </>
    ),
  },
  month: {
    label: 'Keep 30 days',
    prompt: 'keep exports for a month instead',
    files: [
      {
        name: 'infra/alchemy.run.ts',
        infra: true,
        lines: [
          { n: 9, code: '      deleteObjectsTransition: {' },
          { s: 'del', code: `        condition: { type: 'Age', maxAge: 7 * 24 * 60 * 60 },` },
          { n: 10, s: 'add', code: `        condition: { type: 'Age', maxAge: 30 * 24 * 60 * 60 },` },
          { n: 11, code: '      },' },
        ],
      },
    ],
    plan: (
      <>
        <span className="text-(--code-warn)">~</span> exports-storage{' '}
        <span className="text-(--code-dim)">update lifecycle rule</span>
      </>
    ),
  },
  strict: {
    label: 'Exact expiry',
    prompt: 'block downloads after exactly 7 days',
    files: [
      {
        name: 'src/download.ts',
        lines: [
          { n: 8, code: '  const saved = await getOwnedExport(env, user, id);' },
          { n: 9, s: 'add', code: '  if (Date.now() > saved.createdAt + 7 * DAY_MS) {' },
          { n: 10, s: 'add', code: `    return new Response('Export expired', { status: 410 });` },
          { n: 11, s: 'add', code: '  }' },
          { n: 12, code: '  const file = await env.EXPORTS.get(saved.key);' },
        ],
      },
    ],
    plan: <span className="text-(--code-dim)">No changes.</span>,
    note: 'The lifecycle rule deletes files on its own schedule, so a strict cutoff has to live in the app.',
  },
};

const REQUEST_OPTIONS = (Object.keys(REQUESTS) as RequestId[]).map((id) => ({ value: id, label: REQUESTS[id].label }));

const LOCATION_OPTIONS: { value: InfraLocation; label: string }[] = [
  { value: 'repo', label: 'In the repo' },
  { value: 'dashboard', label: 'In a dashboard' },
];

const DiffStat = ({ lines }: { lines: DiffLine[] }) => {
  const adds = lines.filter((line) => line.s === 'add').length;
  const dels = lines.filter((line) => line.s === 'del').length;
  return (
    <>
      {adds > 0 && <span className="text-(--code-add)">+{adds}</span>}
      {adds > 0 && dels > 0 && ' '}
      {dels > 0 && <span className="text-(--code-del)">-{dels}</span>}
    </>
  );
};

const FileSection = ({ file }: { file: FileDiff }) => (
  <Section
    name={
      <>
        {file.name} <DiffStat lines={file.lines} />
      </>
    }
  >
    {file.lines.map((line, index) => (
      <Line key={index} n={line.s === 'del' ? '-' : line.s === 'add' && !line.n ? '+' : line.n} state={line.s}>
        {hl(line.code)}
      </Line>
    ))}
  </Section>
);

const DashboardSection = () => (
  <Section name="Cloudflare dashboard">
    <Line n="">
      <span className="inline-block h-[0.55em] rounded-[3px] bg-(--code-fg)/9 align-middle" style={{ width: '26ch' }} />
    </Line>
    <Line n="">
      <span className="inline-block h-[0.55em] rounded-[3px] bg-(--code-fg)/9 align-middle" style={{ width: '18ch' }} />
    </Line>
    <div className="pt-1.5 pr-4 pl-[calc(12px+5ch)] font-sans text-[12.5px] leading-normal whitespace-normal text-(--code-dim)">
      The bucket and its rule live here. The agent can't read or change them, so this part of the change is yours to
      make by hand.
    </div>
  </Section>
);

export function FeatureDiff() {
  const [requestId, setRequestId] = useState<RequestId>('add');
  const [location, setLocation] = useState<InfraLocation>('repo');

  const request = REQUESTS[requestId];
  const inRepo = location === 'repo';
  const appFiles = request.files.filter((file) => !file.infra);
  const infraFiles = request.files.filter((file) => file.infra);

  return (
    <div className="my-6 flex w-full flex-col gap-3.5 text-sm">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        <Segmented label="Ask the agent" options={REQUEST_OPTIONS} value={requestId} onChange={setRequestId} />
        <Segmented label="Infra lives" options={LOCATION_OPTIONS} value={location} onChange={setLocation} />
      </div>

      <CodeWindow
        title={
          <>
            <span className="text-(--code-dim)">{'> '}</span>
            {request.prompt}
          </>
        }
        aside="the agent's change"
      >
        <div key={requestId} className="animate-in duration-200 fade-in motion-reduce:animate-none" aria-live="polite">
          {appFiles.map((file) => (
            <FileSection key={file.name} file={file} />
          ))}
          {infraFiles.length > 0 && (
            <div className="grid">
              <Layer on={inRepo}>
                {infraFiles.map((file) => (
                  <FileSection key={file.name} file={file} />
                ))}
              </Layer>
              <Layer on={!inRepo}>
                <DashboardSection />
              </Layer>
            </div>
          )}
          <Section name="$ alchemy plan --stage staging">
            <div className="grid">
              <Layer on={inRepo}>
                <Line>{request.plan}</Line>
              </Layer>
              <Layer on={!inRepo}>
                <Line>
                  <span className="text-(--code-dim)">No changes.</span>
                </Line>
              </Layer>
            </div>
            {request.note && (
              <div className="pt-1.5 pr-4 pl-[calc(12px+5ch)] font-sans text-[12.5px] leading-normal whitespace-normal text-(--code-dim)">
                {request.note}
              </div>
            )}
          </Section>
        </div>
      </CodeWindow>

      <div className="text-xs leading-snug text-xghoststroke">Plan output is simplified.</div>
    </div>
  );
}
