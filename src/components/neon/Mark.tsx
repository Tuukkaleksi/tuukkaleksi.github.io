export function ShipMark() {
  return (
    <svg viewBox="0 0 42 46" width="32" aria-hidden="true">
      <path d="M21 1 41 31 26 23 21 28 16 23 1 31Z" fill="#fff5df" />
      <path d="M19 30 17 38 8 45 12 33ZM29 30 27 38 18 45 22 33Z" fill="var(--accent)" />
    </svg>
  );
}

// Scalable lettering based on the hangar title in the 2.4 export.
export function Wordmark() {
  return (
    <svg viewBox="0 0 354 149" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M2 72 17 0H39L68 40 77 0H98L83 72H61L32 32 23 72Z
        M89 72 104 0H179L176 16H122L119 28H167L164 43H116L113 56H167L164 72Z
        M173 57 182 15 200 0H253L265 15 256 57 238 72H185Z
        M196 51 200 56H229L235 51 241 21 237 16H208L202 21Z
        M258 72 273 0H295L324 40 333 0H354L339 72H317L288 32 279 72Z"/>
      <path fill="var(--accent)" d="M0 148 14 80H71L87 99 81 129 57 148Z
        M25 131H51L62 122 66 104 59 97H32Z
        M82 148 96 80H158L168 92 163 117 151 126H146L162 148H136L122 126H108L103 148Z
        M111 111H142L146 108 148 99 145 96H114Z
        M164 148 178 80H200L186 148Z M191 148 205 80H277L274 97H223L220 108H262L259 124H217L212 148Z
        M292 148 303 97H278L281 80H354L351 97H325L314 148Z" />
    </svg>
  );
}
