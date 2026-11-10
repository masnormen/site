import { useState } from 'react';

import { CodeWindow, Collapse, hl, Layer, Line, Roll, Section, Segmented } from './ui';

type InfraLocation = 'repo' | 'dashboard';

const CURRENT_DAYS = 7;

const LOCATION_OPTIONS: { value: InfraLocation; label: string }[] = [
  { value: 'repo', label: 'In the repo' },
  { value: 'dashboard', label: 'In a dashboard' },
];

const DAY_OPTIONS = [1, 7, 30].map((days) => ({ value: days, label: `${days} ${days === 1 ? 'day' : 'days'}` }));

const Exports = () => <span className="pw-mark">{hl('EXPORTS')}</span>;

const MaxAge = ({ days }: { days: React.ReactNode }) => (
  <>
    {hl(`      condition: { type: 'Age', maxAge: `)}
    <span className="pw-number">{days}</span>
    {hl(' * 24 * 60 * 60 },')}
  </>
);

export function RetentionTrace() {
  const [location, setLocation] = useState<InfraLocation>('repo');
  const [days, setDays] = useState(CURRENT_DAYS);

  const inRepo = location === 'repo';
  const changed = days !== CURRENT_DAYS;

  return (
    <div className="pw">
      <div className="pw-controls">
        <Segmented label="Keep exports for" options={DAY_OPTIONS} value={days} onChange={setDays} />
        <Segmented label="Infra lives" options={LOCATION_OPTIONS} value={location} onChange={setLocation} />
      </div>

      <CodeWindow
        title={
          <>
            <span className="pw-dim">{'> '}</span>keep exports for <Roll value={days} /> {days === 1 ? 'day' : 'days'}
          </>
        }
        aside="what the agent reads"
      >
        <Section name="src/exports.ts">
          <Line n={6}>
            {hl('  await env.')}
            <Exports />
            {hl('.put(key, csv, {')}
          </Line>
        </Section>

        <div className="pw-stack">
          <Layer on={inRepo}>
            <Section name="infra/alchemy.run.ts">
              <Line n={5}>{hl(`const exports = Cloudflare.R2.Bucket('exports', {`)}</Line>
              <Line n="⋯" state="fold" />
              <Collapse open={changed}>
                <Line n="-" state="del">
                  <MaxAge days={CURRENT_DAYS} />
                </Line>
              </Collapse>
              <Line n={changed ? '+' : 10} state={changed ? 'add' : undefined}>
                <MaxAge days={<Roll value={days} />} />
              </Line>
              <Line n="⋯" state="fold" />
              <Line n={18}>
                {hl('  env: { ')}
                <Exports />
                {hl(': exports },')}
              </Line>
            </Section>
          </Layer>
          <Layer on={!inRepo}>
            <Section name="Cloudflare dashboard">
              <Line n="">
                <span className="pw-bar" style={{ width: '26ch' }} />
              </Line>
              <Line n="">
                <span className="pw-bar" style={{ width: '18ch' }} />
              </Line>
              <Line n="">
                <span className="pw-bar" style={{ width: '22ch' }} />
              </Line>
              <div className="pw-note">
                The bucket and its cleanup rule are not in the repo. The agent can't see which bucket{' '}
                <span className="pw-type">EXPORTS</span> is, or that files expire.
              </div>
            </Section>
          </Layer>
        </div>

        <Section name="$ alchemy plan --stage staging">
          <div className="pw-stack">
            <Layer on={inRepo && changed}>
              <Line>
                <span className="pw-warn">~</span> exports <span className="pw-dim">update lifecycle rule</span>
              </Line>
            </Layer>
            <Layer on={!inRepo || !changed}>
              <Line>
                <span className="pw-dim">No changes.</span>
              </Line>
            </Layer>
          </div>
        </Section>
      </CodeWindow>

      <div className="pw-footnote">Plan output is simplified.</div>
    </div>
  );
}
