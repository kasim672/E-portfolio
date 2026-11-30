import { GelButton } from '../components/GelButton'
import { GitHubIcon, LinkedInIcon } from '../components/icons/SocialIcons'
import { Window } from '../components/Window'
import { contact, person, requirements, system } from '../data/portfolio'

function AboutThisKasim() {
  return (
    <Window title="about this kasim">
      <div className="flex flex-col items-center gap-7 px-6 py-8 sm:flex-row sm:items-start sm:gap-9 sm:px-9">
        <img
          src="/favicon.svg?v=2"
          width={132}
          height={132}
          alt=""
          className="shrink-0 drop-shadow-[0_14px_22px_rgb(20_70_160_/_0.35)]"
          draggable={false}
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-[30px] font-[720] leading-none tracking-[-0.03em]">{person.fullName}</h3>
          <p className="mt-2 text-[14px] text-ink-3">version 3 · third year · {person.role}</p>
          <dl className="mt-5">
            {system.rows.map((row) => (
              <div key={row.key} className="spec-row">
                <dt>{row.key}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <GelButton href={contact.github} size="sm" tone="white" external icon={<GitHubIcon width={13} height={13} />}>
              github
            </GelButton>
            <GelButton href={contact.linkedin} size="sm" tone="white" external icon={<LinkedInIcon width={13} height={13} />}>
              linkedin
            </GelButton>
          </div>
        </div>
      </div>
    </Window>
  )
}

function Requirements() {
  return (
    <Window title="requirements.txt — zsh" variant="dark" className="h-full">
      <div className="term text-[12.5px]">
        <div>
          <span className="prompt">$ </span>cat ~/kasim/requirements.txt
        </div>
        {requirements.map((group) => (
          <div key={group.group} className="mt-3">
            <div className="dim"># {group.group}</div>
            <div className="flex flex-wrap gap-x-4">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-3">
          <span className="prompt">$ </span>
          <span className="caret" />
        </div>
      </div>
    </Window>
  )
}

export function System() {
  return (
    <section id="system" className="mx-auto max-w-[1180px] px-5 pt-28">
      <h2 className="h2">about this kasim</h2>
      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <AboutThisKasim />
        <Requirements />
      </div>
    </section>
  )
}
