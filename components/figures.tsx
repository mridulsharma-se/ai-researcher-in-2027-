export function Figure({ index }: { index: number }) {
  return (
    <svg
      className="figure"
      viewBox="0 0 180 116"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 ? (
        <g transform="translate(6 2) rotate(-9 90 55)">
          {[2, 1, 0].map((n) => (
            <g transform={'translate(0 ' + n * 12 + ')'} key={n}>
              <path fill={['#fff9ea', '#ffd483', '#fff9ea'][n]} d="M32 54v7l68 22 41-35v-8" />
              <path fill={['#fff9ea', '#ffd483', '#fff9ea'][n]} d="M32 54l42-35 67 21-41 36z" />
              <path d="M99 76v7" />
            </g>
          ))}
          <path d="M71 46l10-2 3-7M105 51l-9 2-4 6M82 53l14-12" />
          <path d="M26 23h14m-7-7v14M141 78h14m-7-7v14" />
        </g>
      ) : index === 1 ? (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse
              key={i}
              cx="91"
              cy="60"
              rx={74 - 10 * i}
              ry={39 - 5.5 * i}
              strokeWidth="1.3"
              transform="rotate(-20 91 60)"
            />
          ))}
          <path d="M39 36l62 1-37 32 51-15-26 7" strokeWidth="2.7" stroke="#344dc1" />
          {[
            [39, 36],
            [101, 37],
            [64, 69],
            [115, 54],
            [89, 61],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#ffb84b" />
          ))}
        </g>
      ) : (
        <g>
          {[0, 1, 2].map((n) => (
            <g key={n} transform={'matrix(1,-.23,0,1,' + (29 + 36 * n) + ',' + (32 + 5 * n) + ')'}>
              <rect width="52" height="65" fill={['#fff9ea', '#99d3ec', '#ffce73'][n]} />
              {Array.from({ length: 4 }, (_, i) => (
                <path
                  key={i}
                  opacity=".55"
                  strokeWidth="1"
                  d={'M' + (i + 1) * 10.4 + ' 0v65 M0 ' + (i + 1) * 13 + 'h52'}
                />
              ))}
              <rect x={n * 10.4} y={13 * n} width="20.8" height="26" fill="#f18e67" />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
