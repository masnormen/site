import { Fragment, type ReactNode } from 'react';

import brawijayaLogo from '@/assets/img/logos/brawijaya.webp';
import deallsLogo from '@/assets/img/logos/dealls.webp';
import govtechLogo from '@/assets/img/logos/govtech.webp';
import kantorkuLogo from '@/assets/img/logos/kantorku.webp';
import monashLogo from '@/assets/img/logos/monash.webp';
import tokopediaLogo from '@/assets/img/logos/tokopedia.webp';
import { FloralShape } from '@/components/assets/shapes/ornaments';
import {
  Awards,
  Highlight,
  HrisModules,
  LinterBot,
  SecureTender,
  SeoBoost,
  Stats,
  TestManagement,
} from '@/components/layouts/home/experience-visuals';
import { Section } from '@/components/layouts/section';
import { cn } from '@/utils/cn';

interface Site {
  name: string;
  url: string;
}

interface Place {
  sites: Site[];
  about?: string;
  logo: string;
  partnerLogo?: string;
  tintClassName: string;
  from?: string;
  to?: string;
  roles: string[];
  highlights?: ReactNode;
}

const WORK: Place[] = [
  {
    sites: [{ name: 'GovTech Procurement', url: 'https://inaproc.id' }],
    about: "Indonesian government's innovative tribe for nationwide procurement",
    logo: govtechLogo,
    tintClassName: 'bg-xred',
    from: '2025',
    roles: ['Software Engineer'],
    highlights: (
      <>
        <Highlight shape="rect" corner="tr">
          <Stats
            items={[
              ['600+', 'govt agencies'],
              ['500k+', 'businesses served'],
              ['Rp900T+', 'procured in 2026'],
            ]}
          />
        </Highlight>
        <Highlight shape="hourglass" corner="bl" caption="Building secure tender system">
          <SecureTender />
        </Highlight>
      </>
    ),
  },
  {
    sites: [
      { name: 'Dealls', url: 'https://dealls.com' },
      { name: 'Kantorku', url: 'https://kantorku.id' },
    ],
    about: 'Indonesian job portal, mentoring and HRIS SaaS, backed by YC',
    logo: deallsLogo,
    partnerLogo: kantorkuLogo,
    tintClassName: 'bg-xpink',
    from: '2023',
    to: '2025',
    roles: ['Senior Software Engineer', 'Software Engineer'],
    highlights: (
      <>
        <Highlight shape="wing" corner="tr" front caption="Built & co-led FE initiatives for">
          <HrisModules />
        </Highlight>
        <Highlight shape="wing" corner="bl" caption="Blog SEO++">
          <SeoBoost />
        </Highlight>
      </>
    ),
  },
  {
    sites: [{ name: 'Tokopedia', url: 'https://www.tokopedia.com' }],
    about: "One of Southeast Asia's leading e-commerce, once contributing 2% of Indonesia's GDP",
    logo: tokopediaLogo,
    tintClassName: 'bg-xyellow',
    from: '2021',
    to: '2022',
    roles: ['Software Engineer (Engineering Productivity)', 'Software Engineer Intern'],
    highlights: (
      <>
        <Highlight shape="hourglass" corner="tr" caption="Test management system">
          <TestManagement />
        </Highlight>
        <Highlight shape="hourglass" corner="bl" caption="Bot that reviews test PRs (pre-AI era)">
          <LinterBot />
        </Highlight>
      </>
    ),
  },
];

const EDUCATION: Place[] = [
  {
    sites: [{ name: 'Monash University', url: 'https://www.monash.edu' }],
    logo: monashLogo,
    tintClassName: 'bg-xblue',
    from: '2024',
    to: '2026',
    roles: ['Master of Cybersecurity'],
    highlights: (
      <Highlight shape="wing" corner="tr">
        <Awards />
      </Highlight>
    ),
  },
  {
    sites: [{ name: 'Universitas Brawijaya', url: 'https://ub.ac.id' }],
    logo: brawijayaLogo,
    tintClassName: 'bg-xcyan',
    roles: ['Bachelor of Computer Science'],
  },
];

const OTHERS: { role: string; org?: string; when: string }[] = [
  { role: 'Instructor', org: 'Asah by Dicoding with Accenture', when: '2025' },
  { role: 'Mentor/Advisor', org: 'Bangkit Academy by Google', when: '2023' },
  { role: 'Web Developer', org: 'Digital Envision Australia (now Upscalix)', when: '2021' },
  { role: 'DevCamp Participant', org: 'Tokopedia', when: '2021' },
  { role: 'Machine Learning cohort', org: 'Bangkit Academy by Google', when: '2021' },
  { role: 'Head & Staff of IT Department', org: 'BEM FILKOM UB', when: '2019 – 2021' },
];

function LogoTile({
  src,
  tintClassName,
  flip,
  small = false,
  className,
}: {
  src: string;
  tintClassName: string;
  flip: boolean;
  small?: boolean;
  className?: string;
}) {
  const size = small ? 28 : 40;
  return (
    <div className={cn('relative', small ? 'size-7' : 'size-10', className)}>
      <div
        className={cn(
          'absolute inset-0',
          small ? 'translate-y-0.5 rounded-lg' : 'translate-y-1 rounded-xl',
          flip ? '-rotate-6' : 'rotate-6',
          flip ? (small ? '-translate-x-0.5' : '-translate-x-1') : small ? 'translate-x-0.5' : 'translate-x-1',
          tintClassName,
        )}
      />
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className={cn(
          'relative size-full border-[1.5px] border-xstroke bg-white object-cover',
          small ? 'rounded-lg' : 'rounded-xl',
        )}
      />
    </div>
  );
}

function PlaceLogo({ place, flip }: { place: Place; flip: boolean }) {
  return (
    <div className="relative size-10 shrink-0 select-none" aria-hidden="true">
      {place.partnerLogo ? (
        <>
          <LogoTile
            src={place.logo}
            tintClassName={place.tintClassName}
            flip={flip}
            small
            className="absolute top-0 left-0"
          />
          <LogoTile
            src={place.partnerLogo}
            tintClassName={place.tintClassName}
            flip={flip}
            small
            className="absolute right-0 bottom-0"
          />
        </>
      ) : (
        <LogoTile src={place.logo} tintClassName={place.tintClassName} flip={flip} />
      )}
    </div>
  );
}

const SCATTER =
  'lg:*:odd:translate-x-3 lg:*:odd:rotate-[2deg] lg:*:even:-mt-1.5 lg:*:even:-translate-x-2 lg:*:even:-rotate-[2.5deg]';
const SCATTER_FLIPPED =
  'lg:*:odd:-translate-x-3 lg:*:odd:-rotate-[2.5deg] lg:*:even:-mt-1.5 lg:*:even:translate-x-4 lg:*:even:rotate-[1.5deg]';

const INK = 'var(--color-xstroke)';

function PlaceItem({
  place,
  flip,
  spacious,
  lowerVisuals,
}: {
  place: Place;
  flip: boolean;
  spacious: boolean;
  lowerVisuals: boolean;
}) {
  const tint = `var(--color-${place.tintClassName.slice(3)})`;
  return (
    <li
      className={cn(
        'group/place relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 pb-14 last:pb-0 sm:gap-x-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_17.5rem] lg:last:pb-0',
        spacious ? 'lg:pb-48' : 'lg:pb-6',
      )}
    >
      <span aria-hidden="true" className="absolute top-13 bottom-3 left-5 w-px bg-xline group-last/place:hidden" />
      <PlaceLogo place={place} flip={flip} />
      <div className="flex min-w-0 flex-col gap-2.5">
        <div className="flex flex-col gap-1.5 pt-0.5">
          <div className="flex items-baseline justify-between gap-x-4">
            <h3 className="font-title text-lg leading-tight font-semibold tracking-tight">
              {place.sites.map((site, index) => (
                <Fragment key={site.url}>
                  {index > 0 && <span className="font-normal text-xghoststroke"> & </span>}
                  <a href={site.url} target="_blank" rel="noopener noreferrer" className="link">
                    {site.name}
                  </a>
                </Fragment>
              ))}
            </h3>
            {(place.from || place.to) && (
              <span className="shrink-0 -translate-y-0.5 text-[13px] text-xghoststroke tabular-nums">
                {place.from && <>{place.from} – </>}
                {place.to ?? <span className="font-medium text-xstroke">Present</span>}
              </span>
            )}
          </div>
          {place.about && <p className="text-[13px] leading-snug text-pretty text-xghoststroke">{place.about}</p>}
        </div>
        <ol className="flex flex-col gap-1">
          {place.roles.map((role) => (
            <li key={role}>
              <h4 className="text-[15px] leading-snug font-medium text-xstroke">{role}</h4>
            </li>
          ))}
        </ol>
      </div>
      {place.highlights && (
        <div
          className={cn(
            'relative col-start-2 mt-8 flex flex-col gap-6 *:odd:rotate-[1.2deg] *:even:-rotate-1 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:h-0 lg:justify-center lg:gap-0 lg:self-center',
            flip ? SCATTER_FLIPPED : SCATTER,
            lowerVisuals && 'lg:translate-y-8',
          )}
          style={{
            '--shape-a': flip ? tint : INK,
            '--shape-b': flip ? INK : tint,
          }}
        >
          {place.highlights}
        </div>
      )}
    </li>
  );
}

function Timeline({ label, places, lowerVisuals = false }: { label: string; places: Place[]; lowerVisuals?: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xs font-medium tracking-[0.08em] text-xghoststroke uppercase">{label}</h2>
      <ol className="sm:px-3">
        {places.map((place, index) => (
          <PlaceItem
            key={place.logo}
            place={place}
            flip={index % 2 === 1}
            spacious={Boolean(place.highlights && places[index + 1]?.highlights)}
            lowerVisuals={lowerVisuals}
          />
        ))}
      </ol>
    </div>
  );
}

function Others() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xs font-medium tracking-[0.08em] text-xghoststroke uppercase">Others</h2>
      <ul className="flex flex-col divide-y divide-xline/60">
        {OTHERS.map((item) => (
          <li
            key={item.role + item.when}
            className="flex flex-col gap-x-4 py-1.5 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <span className="text-sm font-medium">
              {item.role}
              {item.org && (
                <span className="hidden font-normal text-xghoststroke sm:inline">
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  {item.org}
                </span>
              )}
            </span>
            <span className="truncate text-[13px] text-xghoststroke tabular-nums sm:shrink-0">
              {item.org && (
                <span className="sm:hidden">
                  {item.org}
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                </span>
              )}
              {item.when}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      title={
        <>
          The <span className="text-xblue">Journey</span>
        </>
      }
      icon={
        <FloralShape
          className="h-full w-full rotate-[20deg] text-xcyan transition-transform hover:scale-120 hover:rotate-[-30deg]"
          aria-hidden="true"
        />
      }
      description="A few places that shaped how I build software, and that I helped shape in return."
    >
      <div className="flex flex-col gap-14 lg:gap-32">
        <Timeline label="Relevant Work" places={WORK} lowerVisuals />
        <div className="flex flex-col gap-10 lg:gap-14">
          <Timeline label="Education" places={EDUCATION} />
          <Others />
        </div>
      </div>
    </Section>
  );
}
