import { useId } from 'react';

import './widgets.css';

const TOKEN =
  /(\/\/.*)|('[^']*')|\b(const|export|type|await|typeof|async|function|import|from)\b|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\()|\b([A-Z][\w$]*)\b/g;
const TOKEN_KINDS = ['comment', 'string', 'keyword', 'number', 'func', 'type'];

export function hl(code: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    if (match.index > last) out.push(code.slice(last, match.index));
    const kind = TOKEN_KINDS[match.slice(1).findIndex(Boolean)];
    out.push(
      <span key={match.index} className={`pw-${kind}`}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  out.push(code.slice(last));
  return out;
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
    <div className="pw-field">
      <span className="pw-field-label" id={`${id}-label`}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        className="pw-seg"
        style={{ '--count': options.length, '--index': index } as React.CSSProperties}
      >
        <span className="pw-seg-thumb" aria-hidden />
        {options.map((option) => (
          <label key={option.value} className="pw-seg-option" data-on={option.value === value || undefined}>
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

export const CodeWindow = ({
  title,
  aside,
  children,
}: {
  title: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="pw-window">
    <div className="pw-window-title">
      <span>{title}</span>
      {aside && <span className="pw-window-aside">{aside}</span>}
    </div>
    <div className="pw-window-body">{children}</div>
  </div>
);

export const Section = ({ name, children }: { name?: React.ReactNode; children: React.ReactNode }) => (
  <div className="pw-section">
    {name ? <div className="pw-section-name">{name}</div> : <div className="pw-section-gap" />}
    {children}
  </div>
);

export const Line = ({
  n,
  state,
  children,
}: {
  n?: React.ReactNode;
  state?: 'add' | 'del' | 'fold';
  children?: React.ReactNode;
}) => (
  <div className="pw-line" data-state={state}>
    <span className="pw-ln">{n}</span>
    <span className="pw-code">{children}</span>
  </div>
);

export const Collapse = ({ open, children }: { open: boolean; children: React.ReactNode }) => (
  <div className="pw-collapse" data-open={open || undefined} inert={!open}>
    <div className="pw-collapse-inner">{children}</div>
  </div>
);

export const Layer = ({ on, children }: { on: boolean; children: React.ReactNode }) => (
  <div className="pw-layer" data-on={on || undefined} inert={!on}>
    {children}
  </div>
);

export const Roll = ({ value }: { value: React.Key }) => (
  <span key={value} className="pw-roll">
    {value}
  </span>
);
