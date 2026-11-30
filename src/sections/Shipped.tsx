import { ExternalLink } from 'lucide-react'
import { GelButton } from '../components/GelButton'
import { GitHubIcon } from '../components/icons/SocialIcons'
import { Window } from '../components/Window'
import { shipped, type ShippedProject } from '../data/portfolio'

function Marquee() {
  const words = Array.from({ length: 8 }, () => "things i've shipped")
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="marquee-word">
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}

function ShipCard({ project }: { project: ShippedProject }) {
  return (
    <article className="ship-card">
      <Window title={project.file} tint={project.tint}>
        <div className="p-5">
          <h3 className="text-[19px] font-[650] tracking-[-0.02em]">{project.name}</h3>
          <p className="mt-2 text-[15px] leading-[1.55] text-[#4a4a4a]">{project.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          {project.live || project.repo ? (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.live ? (
                <GelButton href={project.live} size="sm" external icon={<ExternalLink size={13} strokeWidth={2.4} aria-hidden />}>
                  open live site
                </GelButton>
              ) : null}
              {project.repo ? (
                <GelButton href={project.repo} size="sm" tone="white" external icon={<GitHubIcon width={13} height={13} />}>
                  code
                </GelButton>
              ) : null}
            </div>
          ) : (
            <p className="mt-5 text-[13px] text-ink-3">research code, not public yet</p>
          )}
        </div>
      </Window>
    </article>
  )
}

export function Shipped() {
  return (
    <section id="shipped" className="pt-32">
      <h2 className="sr-only">things i've shipped</h2>
      <Marquee />
      <div className="mx-auto mt-14 max-w-[1180px] px-5">
        <p className="lede max-w-[44rem]">
          Research is half the job. The other half is putting models and tools in front of people, so I build those too.
        </p>
        <div className="masonry mt-10">
          {shipped.map((p) => (
            <ShipCard key={p.file} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
