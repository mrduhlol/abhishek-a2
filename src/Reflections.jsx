const tones = ['#001c20', '#378579', '#ffefbb', '#a3d5ae']

// Stationary, asymmetric luminance sequences follow the painted wave crests.
// Reverse the sequence on adjacent rings to suggest opposing currents.
export default function Reflections() {
  return (
    <svg className="reflections" viewBox="0 0 1672 941" fill="none">
      {Array.from({ length: 19 }, (_, i) => {
        const radius = 58 + i * 15 + i * i * .66
        const y = 680 + i * i * .44
        const step = 5 + i * .47
        return (
          <g key={i} opacity={.32 + .15 * Math.cos(i * 2.3)}>
            {tones.map((color, k) => (
              <ellipse key={color} cx={900 + 14 * Math.sin(i)} cy={y}
                rx={radius} ry={radius * .058} stroke={color}
                strokeLinecap="round" strokeWidth={1.05 + i * .082}
                strokeDasharray={step + ' ' + step * 3}
                strokeDashoffset={i * 17 + (i % 2 ? -k : k) * step}
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
