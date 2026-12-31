export function Print({ slug }: { slug: string }) {
  const rain = slug === "rainy-day-play";
  const bag = slug === "tiny-traveler-bag";
  return (
    <svg aria-hidden="true" viewBox="0 0 400 420" className="print">
      <g transform="rotate(-10 200 210)" stroke="#151829" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {rain ? (
          <>
            <path d="M200 90v205q0 65-48 45q-15-8-13-26" fill="none"/>
            <path d="M48 218C60 60 340 60 352 218Q309 182 278 218Q200 180 122 218Q88 182 48 218Z" fill="#ffda42"/>
            <path d="M122 218Q128 112 200 100Q272 112 278 218Q200 180 122 218Z" fill="#fff6de"/>
            <path d="M65 115l-9 14m70-70-9 14m216 32-9 14M82 257l-9 14m210 10-9 14" stroke="#254bff"/>
          </>
        ) : bag ? (
          <>
            <path d="M120 170C115 20 285 20 280 170" fill="none" strokeWidth="25"/>
            <rect x="73" y="130" width="254" height="206" rx="44" fill="#ef6249"/>
            <path d="M77 181Q200 249 323 181" fill="none"/>
            <rect x="172" y="181" width="56" height="58" rx="17" fill="#ffe955"/>
            <path d="M120 274h55" stroke="white"/>
          </>
        ) : (
          <>
            <path d="M64 273Q82 92 225 101Q325 110 330 277Z" fill="#315dfb"/>
            <path d="M66 263Q155 214 268 257Q405 305 291 317Q134 319 66 263Z" fill="#fff7e3"/>
            <path d="M225 102Q149 133 154 235" fill="none"/>
            <circle cx="219" cy="101" r="11" fill="#ff593d"/>
            <path d="M231 172v29m-14-14h28" stroke="#ffea42" strokeWidth="12"/>
          </>
        )}
      </g>
    </svg>
  );
}

export function Bloom() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="bloom">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="60" cy="32" rx="18" ry="31" fill="#ffdf42" transform={`rotate(${45*i} 60 60)`}/>
      ))}
      <circle cx="60" cy="60" r="32" fill="#ffdf42"/>
      <g fill="#171722"><ellipse cx="50" cy="51" rx="4" ry="8"/><ellipse cx="70" cy="51" rx="4" ry="8"/></g>
      <path d="M42 68Q60 91 78 68" fill="none" stroke="#171722" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}
