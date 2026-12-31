export function Sigil() {
  return (
    <svg viewBox="0 0 52 72" fill="currentColor" aria-hidden="true">
      <path d="M17 49a24 24 0 1 1 18 0v-5a20 20 0 1 0-18 0z" />
      <path d="M26 7 37 22 26 37 15 22Zm0 6-7 9 7 9 7-9z" fillRule="evenodd" />
      <path d="m20 33 4 5v33l-4-7zm12 0-4 5v33l4-7z" />
    </svg>
  );
}

export function Crest() {
  return (
    <svg className="ec-crest" viewBox="0 0 180 104" fill="none" stroke="currentColor" aria-hidden="true">
      {[false,true].map((flip) => (
        <g key={String(flip)} transform={flip ? "translate(180 0) scale(-1 1)" : undefined}>
          <path fill="currentColor" stroke="none" d="M86 89Q81 69 60 60L44 53 24 51 9 44 24 48 36 47 20 32 14 17 26 32 35 38 31 16 42 39 61 51 56 33 47 20 43 2 50 17 61 30 60 17 65 8 64 28 72 52 84 66 85 77Z" />
          <path d="M83 94 76 77 63 68 42 65 24 57M71 74 52 71 42 75M79 55Q61 31 84 14" />
          <path d="m80 84-10-6-4 2 8 1zM34 59l-7-6 10 5Z" fill="currentColor" />
        </g>
      ))}
      <circle cx="90" cy="33" r="20" strokeWidth="1.5" />
      <path d="M90 1 94 28 90 23 86 28ZM90 98 87 49 90 44 93 49Z" fill="currentColor" />
      <path d="M90 19 100 33 90 47 80 33Z" strokeWidth="2" />
      <path d="m90 27 4 6-4 6-4-6z" fill="currentColor" />
    </svg>
  );
}

export function Title() {
  return (
    <h1 className="ec-title" aria-label="Eternal Cry">
      <span>Eternal</span>{" "}
      <span className="ec-second"><i />Cry<i /></span>
    </h1>
  );
}
