import { backbones, fractions } from '../data/eurosat'

const W = 250
const H = 150
const PAD = { l: 30, r: 14, t: 14, b: 26 }
const xs = [1, 5, 10, 100].map((p) => Math.log10(p) / 2)
const yMin = 0.75
const x = (t: number) => PAD.l + t * (W - PAD.l - PAD.r)
const y = (v: number) => PAD.t + (1 - (v - yMin) / (1 - yMin)) * (H - PAD.t - PAD.b)

function line(values: readonly number[]) {
  return values.map((v, i) => `${i ? 'L' : 'M'}${x(xs[i]).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
}

/** SSL4EO vs ImageNet ResNet-50 (13 bands), random split, test accuracy vs labels. */
export function MiniChart() {
  const ssl = backbones.find((b) => b.id === 'r50_ssl4eo_13')!.acc.random
  const imagenet = backbones.find((b) => b.id === 'r50_imagenet_13')!.acc.random

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      role="img"
      aria-label="ResNet-50 on 13 bands: self-supervised SSL4EO reaches 0.940 accuracy at 1% of labels, ImageNet needs 100% to reach 0.940."
      className="block"
    >
      {[0.8, 0.9, 1].map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="#ececec" />
          <text x={PAD.l - 6} y={y(v) + 3.5} textAnchor="end" fontSize="9" fill="#777" fontFamily="var(--font-mono)">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      {fractions.map((f, i) => (
        <text key={f} x={x(xs[i])} y={H - 9} textAnchor="middle" fontSize="9" fill="#777" fontFamily="var(--font-mono)">
          {f}
        </text>
      ))}
      <path d={line(imagenet)} fill="none" stroke="var(--color-imagenet)" strokeWidth="2.4" strokeLinecap="round" />
      <path d={line(ssl)} fill="none" stroke="var(--color-ssl)" strokeWidth="2.6" strokeLinecap="round" />
      {ssl.map((v, i) => (
        <circle key={`s${i}`} cx={x(xs[i])} cy={y(v)} r="3" fill="var(--color-ssl)" />
      ))}
      {imagenet.map((v, i) => (
        <circle key={`i${i}`} cx={x(xs[i])} cy={y(v)} r="3" fill="var(--color-imagenet)" />
      ))}
      <text x={x(xs[1]) - 4} y={y(ssl[1]) - 8} fontSize="9.5" fill="var(--color-ssl)" fontWeight="650">
        ssl4eo
      </text>
      <text x={x(xs[1]) + 6} y={y(imagenet[1]) + 14} fontSize="9.5" fill="#6b7486" fontWeight="650">
        imagenet
      </text>
    </svg>
  )
}
