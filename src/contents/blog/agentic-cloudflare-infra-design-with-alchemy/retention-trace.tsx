import { useState } from 'react';

import { cn } from '@/contents/common/cn';

type InfraLocation = 'repo' | 'dashboard';

type Step = {
  source: string;
  code: string;
  note: string;
  missing?: boolean;
  changed?: boolean;
};

const CURRENT_RETENTION_DAYS = 7;

const LOCATION_OPTIONS: { value: InfraLocation; label: string }[] = [
  { value: 'repo', label: 'In the repo' },
  { value: 'dashboard', label: 'In a dashboard' },
];

const RETENTION_OPTIONS = [1, 7, 30].map((days) => ({ value: days, label: `${days} ${days === 1 ? 'day' : 'days'}` }));

const getPlanStep = (location: InfraLocation, days: number): Step => {
  if (location === 'dashboard') {
    return {
      source: 'alchemy plan',
      code: 'nothing to show',
      note: "The stack doesn't know about this rule, so a plan can't show the change.",
      missing: true,
    };
  }
  if (days === CURRENT_RETENTION_DAYS) {
    return { source: 'alchemy plan', code: 'no changes', note: 'The rule already matches.' };
  }
  return {
    source: 'alchemy plan',
    code: 'update exports (lifecycle rule)',
    note: 'One bucket update. The database and domains stay the same.',
    changed: true,
  };
};

const getSteps = (location: InfraLocation, days: number): Step[] => {
  const write: Step = {
    source: 'src/exports.ts',
    code: 'env.EXPORTS.put(key, csv)',
    note: 'The app writes to a binding.',
  };
  const plan = getPlanStep(location, days);

  if (location === 'dashboard') {
    return [
      write,
      {
        source: 'not in the repo',
        code: 'EXPORTS = ?',
        note: "The agent can't see which bucket this is.",
        missing: true,
      },
      {
        source: 'not in the repo',
        code: 'maxAge = ?',
        note: 'You have to describe the cleanup rule, or the agent guesses.',
        missing: true,
      },
      plan,
    ];
  }

  return [
    write,
    {
      source: 'infra/alchemy.run.ts',
      code: 'env: { EXPORTS: exports }',
      note: 'The stack connects that binding to one bucket.',
    },
    {
      source: 'infra/alchemy.run.ts',
      code: `maxAge: ${days} * 24 * 60 * 60`,
      note: 'That bucket has the cleanup rule.',
      changed: days !== CURRENT_RETENTION_DAYS,
    },
    plan,
  ];
};

function Choice<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-1.5 p-0 text-sm text-muted-foreground">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'cursor-pointer rounded-lg border border-border px-3 py-1.5 text-sm transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring',
              option.value === value && 'border-foreground bg-foreground text-background',
            )}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function RetentionTrace() {
  const [location, setLocation] = useState<InfraLocation>('repo');
  const [days, setDays] = useState(CURRENT_RETENTION_DAYS);

  return (
    <div className="my-6 flex w-full flex-col gap-5 rounded-xl border border-border p-4 sm:p-5">
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <Choice
          legend="Where the infra lives"
          name="infra-location"
          options={LOCATION_OPTIONS}
          value={location}
          onChange={setLocation}
        />
        <Choice
          legend="Keep exports for"
          name="retention-days"
          options={RETENTION_OPTIONS}
          value={days}
          onChange={setDays}
        />
      </div>

      <ol className="flex flex-col gap-2" aria-live="polite">
        {getSteps(location, days).map((step, index) => (
          <li
            key={index}
            className={cn(
              'm-0 rounded-lg border border-border px-3 py-2 transition-colors duration-150',
              step.missing && 'border-dashed text-muted-foreground',
            )}
          >
            <div className="font-mono text-xs text-muted-foreground">{step.source}</div>
            <div className="mt-0.5 font-mono text-sm break-words">
              <span className={cn(step.changed && 'rounded-sm bg-xyellow px-1 text-xstroke')}>{step.code}</span>
            </div>
            <div className="mt-1 text-sm">{step.note}</div>
          </li>
        ))}
      </ol>

      <div className="text-xs text-muted-foreground">The plan line is a summary, not exact CLI output.</div>
    </div>
  );
}
