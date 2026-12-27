// Decorative lines only. Their shape is independent of the API response.
export default function Wave() {
  return (
    <svg className="wave" viewBox="0 0 520 170" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ink">
          <stop stopColor="#9a8aff" stopOpacity="0" />
          <stop offset=".33" stopColor="#9878ff" />
          <stop offset=".75" stopColor="#789aff" />
          <stop offset=".91" stopColor="#79ecdf" stopOpacity=".7" />
          <stop offset="1" stopColor="#79ecdf" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(0 8) scale(1 .74)" stroke="url(#ink)" strokeWidth="1.05">
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} d={`M0 ${60 + i * 3} C140 ${-20 + i * 8} 150 ${220 - i * 8} 278 ${74 + i * 2.6} S420 ${58 + i * 6} 520 ${80 - i * 2.3}`} />
        ))}
      </g>
    </svg>
  )
}
