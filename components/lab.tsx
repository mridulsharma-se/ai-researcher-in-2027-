'use client'
import { useState, useSyncExternalStore } from 'react'
import { Network, ChartSpline, ScanEye, Pause, Play, RotateCcw } from 'lucide-react'
import { MotionConfig, motion } from 'framer-motion'

function Net({ depth, width, moving }: { depth: number; width: number; moving: boolean }) {
  const counts = [3, ...Array(depth).fill(width), 2]
  const layers = counts.map((n, k) =>
    Array.from({ length: n }, (_, i) => ({
      x: 55 + (k * 380) / (depth + 1),
      y: 122 + (i - (n - 1) / 2) * Math.min(58, 184 / (n - 1)),
    })),
  )
  const edges = layers
    .slice(1)
    .flatMap((col, k) => layers[k].flatMap((a, i) => col.map((b, j) => ({ a, b, k, i, j }))))
  return (
    <svg
      viewBox="0 0 490 278"
      role="img"
      aria-label={
        'Three inputs, ' +
        depth +
        ' hidden layers of ' +
        width +
        ' neurons, two outputs, fully connected'
      }
    >
      {edges.map(({ a, b, k, i, j }, n) => {
        const d = 'M' + a.x + ' ' + a.y + 'L' + b.x + ' ' + b.y
        const signal = (i * 3 + j + k) % 4 === 0
        return (
          <g key={n}>
            <path d={d} stroke="var(--ink)" opacity={0.53} strokeWidth="1.25" />
            {signal && moving && (
              <circle r="3.5" fill="var(--blue)">
                <animateMotion
                  path={d}
                  dur={(depth + 1) * 0.95 + 's'}
                  keyPoints="0;1;1"
                  keyTimes={'0;' + 1 / (depth + 1) + ';1'}
                  calcMode="linear"
                  repeatCount="indefinite"
                  begin={-((depth + 1 - k) * 0.95) + i * 0.045 + 's'}
                />
              </circle>
            )}
          </g>
        )
      })}
      {layers.map((col, k) =>
        col.map(({ x, y }, i) => (
          <g key={k + '-' + i} transform={'translate(' + x + ' ' + y + ')'}>
            <circle r="13" cx="1.5" cy="2" fill="var(--ink)" />
            <circle
              r="13"
              stroke="var(--ink)"
              strokeWidth="2"
              fill={k === 0 ? '#98d6ec' : k === depth + 1 ? '#95d4aa' : '#ffce73'}
            />
            <path
              d="M -8 -3 Q -6 -8 -1 -8"
              fill="none"
              stroke="#fff"
              opacity=".85"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>
        )),
      )}
      {['Input', 'Hidden layers', 'Output'].map((label, i) => (
        <text key={label} x={[55, 245, 435][i]} y="260" textAnchor="middle">
          {label}
        </text>
      ))}
    </svg>
  )
}
function Descent({ rate, steps, moving }: { rate: number; steps: number; moving: boolean }) {
  const point = (w: number) => [245 + w * 62, 224 - w * w * 14]
  const positions = Array.from({ length: steps + 1 }, (_, i) => point(-3.45 * Math.pow(1 - 2 * rate, i)))
  return (
    <svg viewBox="0 0 490 278" role="img" aria-label="Gradient steps along a quadratic loss curve">
      <path d="M25 230H470 M245 230V24" stroke="var(--muted)" strokeDasharray="5 5" />
      <path d="M21.8 42.56 Q245 405.44 468.2 42.56" fill="none" stroke="var(--blue)" strokeWidth="3" />
      <polyline
        fill="none"
        points={positions.map((p) => p.join(',')).join(' ')}
        stroke="var(--ink)"
        strokeWidth="1.7"
        strokeDasharray="4 3"
      />
      {positions.map(([x, y], i) => (
        <motion.circle
          key={rate + '-' + i}
          cx={x}
          cy={y}
          r={i === steps ? 9 : 5}
          initial={false}
          animate={{ opacity: moving ? [0.4, 1, 0.4] : 1 }}
          transition={{ duration: 2, delay: i * 0.12, repeat: moving ? Infinity : 0 }}
          fill={i === steps ? '#ffbf55' : '#97cee9'}
          stroke="var(--ink)"
          strokeWidth="1.8"
        />
      ))}
      <text x="245" y="260" textAnchor="middle">
        Final loss = {(3.45 ** 2 * (1 - 2 * rate) ** (2 * steps)).toFixed(4)}
      </text>
    </svg>
  )
}
const words = ['The', 'cat', 'sat', 'on', 'the', 'mat']
function Attn({ focus, temp, moving }: { focus: number; temp: number; moving: boolean }) {
  const scores = words.map((_, i) => Math.exp(-Math.abs(i - focus) / temp))
  const weights = scores.map((s) => s / scores.reduce((a, b) => a + b, 0))
  return (
    <svg
      viewBox="0 0 490 278"
      role="img"
      aria-label={'Illustrative attention centered on ' + words[focus]}
    >
      {weights.map((w, i) => (
        <g key={i}>
          <motion.rect
            initial={false}
            animate={{ height: w * 191, y: 212 - w * 191 }}
            transition={{ duration: moving ? 0.25 : 0 }}
            x={29 + i * 74}
            width="57"
            fill={focus === i ? '#ffce73' : '#99d5ef'}
            rx="3"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          <text x={57 + i * 74} textAnchor="middle" y={199 - w * 191}>
            {(100 * w).toFixed(0)}%
          </text>
          <text x={57 + i * 74} textAnchor="middle" y={239}>
            {words[i]}
          </text>
        </g>
      ))}
    </svg>
  )
}
const modes = [
  {
    name: 'Network',
    icon: Network,
    title: 'Feedforward neural network',
    a: 'Hidden layers',
    b: 'Neurons / layer',
    maxA: 4,
    maxB: 6,
    initial: [2, 4],
    hint: 'Move the sliders to reshape the network.',
  },
  {
    name: 'Descent',
    icon: ChartSpline,
    title: 'Gradient descent',
    a: 'Learning rate',
    b: 'Steps',
    maxA: 19,
    maxB: 12,
    initial: [3, 6],
    hint: 'Push the rate above 0.5 to cross the minimum.',
  },
  {
    name: 'Attention',
    icon: ScanEye,
    title: 'Toy attention weights',
    a: 'Focus position',
    b: 'Temperature',
    maxA: 6,
    maxB: 20,
    initial: [2, 7],
    hint: 'Scores favor nearby words. Turn up the temperature to flatten the weights.',
  },
]
function Range({
  label,
  value,
  max,
  min = 1,
  read,
  set,
}: {
  label: string
  value: number
  max: number
  min?: number
  read: number | string
  set: (n: number) => void
}) {
  return (
    <label className="tuner">
      <span>
        {label}
        <strong>{read}</strong>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={String(read)}
        style={{
          background:
            'linear-gradient(to right, var(--blue) ' +
            ((value - min) / (max - min)) * 100 +
            '%,var(--track) 0)',
        }}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  )
}
function watchMotion(cb: () => void) {
  const pref = window.matchMedia('(prefers-reduced-motion: reduce)')
  pref.addEventListener('change', cb)
  return () => pref.removeEventListener('change', cb)
}
export function Lab() {
  const [tab, select] = useState(0)
  const [settings, save] = useState(modes.map((x) => x.initial))
  const reduced = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => true,
  )
  const [run, play] = useState<boolean | null>(null)
  const moving = run ?? !reduced
  const config = modes[tab],
    [a, b] = settings[tab]
  const set = (pair: number[]) => save((values) => values.map((x, i) => (i === tab ? pair : x)))
  return (
    <MotionConfig reducedMotion="user">
      <section className="lab note" aria-label="Interactive lab">
        <div className="lab-heading">
          <span className="eyebrow">
            <i className="dot" /> Interactive lab
          </span>
          <button
            className="motion"
            aria-label={moving ? 'Pause animation' : 'Play animation'}
            aria-pressed={moving}
            onClick={() => play(!moving)}
          >
            {moving ? <Pause /> : <Play />} Motion {moving ? 'on' : 'off'}
          </button>
        </div>
        <div className="modes">
          {modes.map(({ icon: Icon, name }, i) => (
            <button key={name} aria-pressed={i === tab} onClick={() => select(i)}>
              <Icon />
              {name}
            </button>
          ))}
        </div>
        <div className="lab-title">
          <h2>{config.title}</h2>
          <span>{tab === 0 ? a * b + 5 + ' neurons' : tab === 1 ? 'L(w) = w²' : 'softmax(s/T)'}</span>
        </div>
        <div className="plot">
          {tab === 0 ? (
            <Net depth={a} width={b} moving={moving} />
          ) : tab === 1 ? (
            <Descent rate={a / 20} steps={b} moving={moving} />
          ) : (
            <Attn focus={a - 1} temp={b / 10} moving={moving} />
          )}
        </div>
        <div className="tuners">
          <Range
            label={config.a}
            max={config.maxA}
            value={a}
            read={tab === 1 ? (a / 20).toFixed(2) : a}
            set={(n) => set([n, b])}
          />
          <Range
            label={config.b}
            max={config.maxB}
            min={tab === 0 ? 2 : 1}
            value={b}
            read={tab === 2 ? (b / 10).toFixed(1) : b}
            set={(n) => set([a, n])}
          />
          <button
            title="Reset experiment"
            aria-label="Reset experiment"
            className="square"
            onClick={() => set(config.initial)}
          >
            <RotateCcw size={17} />
          </button>
        </div>
        <div className="hint">
          <svg width="42" height="21" viewBox="0 0 42 21" aria-hidden="true">
            <path
              d="M39 17Q13 19 5 3M4 13L4 2L16 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          {config.hint}
        </div>
      </section>
    </MotionConfig>
  )
}
