import { useRef, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { TypedBubble } from '../components/Bubble'
import { AgentTrace } from './research/AgentTrace'
import { LabList } from './research/LabList'
import { LabelEfficiency } from './research/LabelEfficiency'
import { Sensitivity } from './research/Sensitivity'

type RowProps = {
  id?: string
  question: string
  title: string
  body: ReactNode
  demo: (active: boolean) => ReactNode
}

function Row({ id, question, title, body, demo }: RowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false
  const focused = useInView(ref, { margin: '-38% 0px -38% 0px' })
  const seen = useInView(ref, { once: true, amount: 0.35 })
  const active = reduce || focused

  return (
    <div id={id} ref={ref} className="row" data-active={active}>
      <div>
        <TypedBubble text={question} active={seen} />
        <h3 className="row-title mt-10">{title}</h3>
        <div className="row-body">{body}</div>
      </div>
      <div>{demo(seen)}</div>
    </div>
  )
}

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-[1180px] px-5 pt-24">
      <h2 className="h2 max-w-[48rem]">the questions i work on</h2>
      <p className="lede mt-4 max-w-[44rem]">
        Each answer below is drawn from the results files in my repositories, so you can poke at the actual numbers.
      </p>

      <Row
        question="can a model learn land cover from 163 images?"
        title="label-efficient earth observation"
        body={
          <>
            On EuroSAT, a ResNet-50 pretrained self-supervised on Sentinel-2 (SSL4EO) reaches 94.0% test accuracy from
            163 labelled images. The 13-band ImageNet ResNet-50 needs all 16,200 to match it, and the best ImageNet
            model needs about 1,359, roughly 8 times more. 168 linear-probe runs over 3 seeds, on random and
            longitude-based spatial splits. Fine-tuning is next.
          </>
        }
        demo={(active) => <LabelEfficiency active={active} />}
      />

      <Row
        question="are fewer farms irrigating in al-jawf?"
        title="a trend, or a threshold?"
        body={
          <>
            With default settings my detector proposes 162 candidate fields in 2019 and 144 in 2025, a drop of 18. Moving two
            thresholds changes a single year's count by up to 124. So from one scene a year, the honest answer is that
            we can't tell yet, and the pipeline now reports the spread instead of one number.
          </>
        }
        demo={() => <Sensitivity />}
      />

      <Row
        question="what was the ndvi of farm 001 on 15 may 2023?"
        title="agents that show their work"
        body={
          <>
            A local 3B model answers questions about farm imagery through six deterministic geospatial tools, and a
            verifier flags any number that does not appear in tool output and asks for one rewrite. After I fixed the
            prompt and added a location guard, qwen2.5:3b picked the right tools in 7 of 20 benchmark questions, up
            from 5, and used the right farm coordinates in all 5 of its data calls. It still invented an NDVI threshold,
            which a value-only check cannot catch. One seed, one run each, and the write-up says all of this.
          </>
        }
        demo={(active) => <AgentTrace active={active} />}
      />

      <Row
        id="lab"
        question="what are you working on next?"
        title="written down before running"
        body={
          <>
            Three studies whose hypotheses, metrics and decision rules were fixed before any experiment ran. The
            pipelines are built and tested; the results get reported whichever way they land.
          </>
        }
        demo={() => <LabList />}
      />
    </section>
  )
}
