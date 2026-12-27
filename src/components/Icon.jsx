// All icons use the same 24 x 24 viewBox and inherit their text colour.
const paths = {
  arrow: 'M6 18 18 6M6 6h12v12',
  star: 'm12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9Z',
  fork: 'M8 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM20 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM14 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM6 7v2q0 3 3 3h6q3 0 3-3V7M12 12v5',
  folder: 'M3 18V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  ticket: 'M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 4v2m0 4v2',
  wallet: 'M20 10V7H5a2 2 0 0 1-.3-4H17v4M3 5v13a2 2 0 0 0 2 2h15v-4M22 10h-5a3 3 0 0 0 0 6h5ZM17 13h.2',
  route: 'M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm14 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 6h9a3 3 0 1 1 0 6H7a3 3 0 1 0 0 6h9',
  leaf: 'M5 18C0 6 13 7 21 3c0 10-2 20-16 15ZM3 21l12-10',
  camera: 'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
}

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
