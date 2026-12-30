function Glyph({ children }: { children: React.ReactNode }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21" aria-hidden>{children}</svg>;
}

export function InstagramIcon() {
  return <Glyph><rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.3" stroke="currentColor" strokeWidth="2" fill="none" /><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.7" cy="6.4" r="1.2" /></Glyph>;
}

export function GithubIcon() {
  return <Glyph><path d="M12 .9a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.53v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.49-.28-5.1-1.25-5.1-5.55 0-1.23.43-2.23 1.15-3.02-.12-.28-.5-1.42.1-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.62 0c2.13-1.45 3.08-1.15 3.08-1.15.6 1.55.22 2.69.1 2.97a4.4 4.4 0 0 1 1.15 3.02c0 4.31-2.62 5.26-5.12 5.54.41.35.76 1.04.76 2.1v3.08c0 .3.2.64.77.52A11.2 11.2 0 0 0 12 .9Z"/></Glyph>;
}

export function LinkedinIcon() {
  return <Glyph><path fillRule="evenodd" d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1Zm1.9 7.5h3V19h-3zM6.4 4.6a1.76 1.76 0 1 0 .01 3.52 1.76 1.76 0 0 0-.01-3.52ZM10 9.5V19h3v-4.9c0-2.9 3.4-3 3.4-.1v5h3v-5.4c0-5.7-5-5-6.5-3v-1.1z"/></Glyph>;
}

export function SoundcloudIcon() {
  return <Glyph><path d="M11 6.5a6.4 6.4 0 0 1 9.3 5.1 3.4 3.4 0 1 1 .3 6.8H11zM8.6 7.5h1.3v11H8.6zM6.3 9.4h1.3v9H6.3zM4 10.4h1.3v8H4zM1.9 12h1v5.6h-1zM0 13.2h.85v3.1H0z"/></Glyph>;
}

export function FacebookIcon() {
  return <Glyph><path d="M13.7 22v-9h3l.5-3.6h-3.5V7.2c0-1.1.4-1.8 1.9-1.8h1.9V2.2L14.6 2c-3 0-5 1.8-5 5.1v2.3H6.5V13h3.1v9z"/></Glyph>;
}

export function XIcon() {
  return <Glyph><path fillRule="evenodd" d="M2 3h6.3l5.1 6.8L19.3 3h2.2l-7.1 8.1L22 21h-6.2l-5.4-7.1L4.2 21H2l7.4-8.5zm3.3 1.6L16.6 19.5h2.2L7.5 4.6z"/></Glyph>;
}
