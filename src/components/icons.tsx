import { LOGO_SRC } from '@/data/content';

/* seafood brand mark */
export function Logo() {
  return (
    <img className="brand-logo-img" src={LOGO_SRC} alt="" aria-hidden="true" />
  );
}

const PATHS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </>
  ),
  heart: <path d="M20.8 8.9c0 5.2-7.8 10.2-7.8 10.2S5.2 14.1 5.2 8.9a4.1 4.1 0 0 1 7.8-1.8 4.1 4.1 0 0 1 7.8 1.8Z" />,
  basket: <><path d="M4 10h16l-1.4 10H5.4L4 10Z" /><path d="m8 10 5-6 5 6M9 14v3m4-3v3m4-3v3" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
  moon: <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />,
  bolt: <path d="m13 2-8 12h6l-1 8 9-13h-6l1-7Z" />,
  mapPin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  phone: <path d="M7 4h3l1.5 4-2 1.5a15 15 0 0 0 5 5l1.5-2 4 1.5v3c0 1.2-1 2-2.2 2C10 19 5 14 5 6.2 5 5 5.8 4 7 4Z" />,
  snowflake: <><path d="M12 3v18m-7.8-13.5 15.6 9m0-9-15.6 9M9 4.8l3 1.8 3-1.8m-6 14.4 3-1.8 3 1.8M4.8 9l1.8 3-1.8 3m14.4-6-1.8 3 1.8 3" /></>,
  shield: <><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-4.8" /></>,
  truck: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="19" r="1.5" /><circle cx="18" cy="19" r="1.5" /></>,
  categories: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  box: <><path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" /><path d="m4 7 8 4 8-4M12 11v10" /></>,
  logOut: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M21 12H9" /></>,
  flame: <path d="M12.5 2.5c.4 3.1-1.3 4.8-2.6 6.4-.8 1-1.4 2-1.4 3.2A3.5 3.5 0 0 0 12 15.6a3.5 3.5 0 0 0 3.5-3.5c0-1.1-.4-2.1-1-3 .8 1.2 2.5 2.8 2.5 5.4A5 5 0 0 1 12 19.5a5 5 0 0 1-5-5c0-3.2 2-5.4 3.4-7.4 1.1-1.5 1.8-2.8 2.1-4.6Z" />,
  sparkles: <><path d="m12 3-1.4 4.2L6.5 8.5l4.1 1.3L12 14l1.4-4.2 4.1-1.3-4.1-1.3L12 3Z" /><path d="m5 15-.7 2-2 .7 2 .7.7 2 .7-2 2-.7-2-.7L5 15Z" /><path d="m19 15-.6 1.7-1.7.6 1.7.6.6 1.7.6-1.7 1.7-.6-1.7-.6L19 15Z" /></>,
  star: <path d="m12 3.2 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.2Z" />,
  bag: <><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  anchor: <><circle cx="12" cy="5.5" r="2.2" /><path d="M12 7.7V20m-4-8h8M5 13a7 7 0 0 0 14 0" /></>,
  award: <><circle cx="12" cy="9" r="5" /><path d="m9.5 13.5-1 7L12 18.5l3.5 2-1-7" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  sliders: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="var(--white)" /><circle cx="15" cy="12" r="2" fill="var(--white)" /><circle cx="10" cy="18" r="2" fill="var(--white)" /></>,
  rotateCcw: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>,
  list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
  messageSquare: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  menu: <path d="M4 9h16M10 15h10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  play: <path d="M8 5.5v13l11-6.5z" />,
};

export type IconName = keyof typeof PATHS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
