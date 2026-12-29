export default function PostageStamp() {
  return (
    <svg className="stamp" viewBox="0 0 116 96" fill="none" aria-hidden="true">
      <g transform="rotate(6 78 46)">
        <path d="M47 6H109V86H47Z" fill="#ffebce" stroke="#f4c996" strokeWidth="5" strokeDasharray="3 2" />
        <path fill="#fff5df" d="M51 10H105V82H51Z" />
        <circle cx="83" cy="37" r="16" fill="#fa9e61" />
        <path fill="#dc9665" d="M51 58L66 46L73 49L91 35L105 46V78H51Z" />
        <path fill="#995941" d="M51 54L62 51L85 62L105 51V78H51Z" />
        <path fill="#583932" d="M51 73Q76 56 105 65V78H51Z" />
        <path d="M56 31q4-1 6 2 1-4 5-5m-2-5q3 0 4 2 1-3 4-4" stroke="#583932" />
      </g>
      <g stroke="#633f32" opacity=".66" transform="rotate(-9 36 66)">
        <circle cx="35" cy="65" r="22" />
        <circle cx="35" cy="65" r="18" strokeWidth=".6" />
        {[61, 66, 71].map(y => <path key={y} d={`M2 ${y}q10-6 20 0t20 0 20 0 20 0`} />)}
      </g>
    </svg>
  )
}
