import { useId, useState } from 'react';
import MingcuteCheckCircleFill from '~icons/mingcute/check-circle-fill';
import MingcuteCloseCircleFill from '~icons/mingcute/close-circle-fill';
import MingcuteWarningFill from '~icons/mingcute/warning-fill';

import { Collapse } from './ui';

type Fit = 'fits' | 'works' | 'breaks';

type Answer = { value: string; label: string; fit: Fit; reply: React.ReactNode };

type Question = { id: string; prompt: string; answers: Answer[] };

const QUESTIONS: Question[] = [
  {
    id: 'storage',
    prompt: 'Where should the CSV files live?',
    answers: [
      {
        value: 'r2',
        label: 'An R2 bucket',
        fit: 'fits',
        reply: 'CSV files are objects. The bucket stays private, and R2 can delete old files for us.',
      },
      {
        value: 'kv',
        label: 'A KV namespace',
        fit: 'works',
        reply: 'Small files fit, but values max out at 25 MiB. KV is built for small, read-heavy values.',
      },
      {
        value: 'postgres',
        label: 'A Postgres column',
        fit: 'works',
        reply: 'File bytes would fill the database, and every download goes through Hyperdrive to Neon.',
      },
    ],
  },
  {
    id: 'download',
    prompt: 'How do users download them?',
    answers: [
      {
        value: 'api',
        label: 'Through the existing API',
        fit: 'fits',
        reply: (
          <>
            The API already checks who owns each report, then reads the file with <code>env.EXPORTS.get(key)</code>.
          </>
        ),
      },
      {
        value: 'presigned',
        label: 'A presigned URL',
        fit: 'works',
        reply: 'The API checks ownership, then hands out a short-lived link. Signing needs R2 API tokens as secrets.',
      },
      {
        value: 'public',
        label: 'A public bucket URL',
        fit: 'breaks',
        reply: 'Anyone with the link could download the file, and the ownership check never runs. Pick another?',
      },
    ],
  },
  {
    id: 'cleanup',
    prompt: 'What removes old files?',
    answers: [
      {
        value: 'lifecycle',
        label: 'A lifecycle rule',
        fit: 'fits',
        reply: 'R2 removes files after 7 days on its own schedule. No job to write or watch.',
      },
      {
        value: 'cron',
        label: 'A Cron Trigger',
        fit: 'works',
        reply: 'One more scheduled job to write, deploy, and watch, for something R2 already does.',
      },
      {
        value: 'on-download',
        label: 'Delete after download',
        fit: 'breaks',
        reply: 'Files nobody downloads would stay forever, and users lose the export after one download. Pick another?',
      },
    ],
  },
];

const FIT_ICONS: Record<Fit, React.FC<React.SVGProps<SVGSVGElement>>> = {
  fits: MingcuteCheckCircleFill,
  works: MingcuteWarningFill,
  breaks: MingcuteCloseCircleFill,
};

function QuestionCard({
  question,
  picked,
  onPick,
}: {
  question: Question;
  picked?: Answer;
  onPick: (value: string) => void;
}) {
  const name = useId();
  const Icon = picked && FIT_ICONS[picked.fit];

  return (
    <div className="pw-turn">
      <fieldset className="pw-card" data-answered={picked ? '' : undefined}>
        <legend className="sr-only">{question.prompt}</legend>
        <div className="pw-card-q" aria-hidden>
          {question.prompt}
        </div>
        {question.answers.map((answer) => (
          <label key={answer.value} className="pw-option" data-on={answer === picked || undefined}>
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={answer === picked}
              onChange={() => onPick(answer.value)}
            />
            <span className="pw-radio" />
            {answer.label}
          </label>
        ))}
      </fieldset>
      <Collapse open={!!picked}>
        <div className="pw-verdict" data-fit={picked?.fit} aria-live="polite">
          {Icon && <Icon width={16} height={16} />}
          <span>{picked?.reply}</span>
        </div>
      </Collapse>
    </div>
  );
}

export function DesignPicker() {
  const [picks, setPicks] = useState<Record<string, string>>({});

  const answers = QUESTIONS.map((question) => question.answers.find((answer) => answer.value === picks[question.id]));
  const openCount = 1 + answers.findIndex((answer) => !answer || answer.fit === 'breaks');
  const visibleCount = openCount === 0 ? QUESTIONS.length : openCount;
  const finished = openCount === 0;
  const allFit = answers.every((answer) => answer?.fit === 'fits');

  return (
    <div className="pw">
      <div className="pw-chat">
        <div className="pw-chat-title">
          <span>Agent</span>
          {Object.keys(picks).length > 0 && (
            <button type="button" className="pw-chat-reset" onClick={() => setPicks({})}>
              Start over
            </button>
          )}
        </div>
        <div className="pw-chat-body">
          <div className="pw-bubble">
            Let users download a previously generated CSV report. Keep the files private and clean them up after a week.
          </div>
          <div className="pw-say">I read the app and the infra. Three decisions before I write code:</div>
          {QUESTIONS.map((question, index) => (
            <Collapse key={question.id} open={index < visibleCount}>
              <QuestionCard
                question={question}
                picked={answers[index]}
                onPick={(value) => setPicks((current) => ({ ...current, [question.id]: value }))}
              />
            </Collapse>
          ))}
          <Collapse open={finished}>
            <div className="pw-turn pw-say" aria-live="polite">
              {allFit
                ? 'That is the smallest change: one bucket with a lifecycle rule, served by the API you already have. Want me to write it?'
                : 'That works, but it adds more to build and run than an R2 bucket, the existing API, and a lifecycle rule. Want me to write it anyway?'}
            </div>
          </Collapse>
        </div>
      </div>
    </div>
  );
}
