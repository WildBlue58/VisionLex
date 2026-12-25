const iconPaths = {
  camera: (
    <>
      <path d="M4 8.75h2.4l1.45-2.1h8.3l1.45 2.1H20a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.75H4A1.5 1.5 0 0 1 2.5 18.25v-8A1.5 1.5 0 0 1 4 8.75Z" />
      <circle cx="12" cy="13.8" r="3.35" />
      <path d="M18 11.5h.01M7.2 6.65l.75-1.3h4.1" />
    </>
  ),
  aperture: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m12 3.5 3.9 6.7M19.6 7.25 12.05 11.6M20.5 13 15.5 10M16.1 18.6 14 11.85M9.5 20.5l3.5-6.1M4.4 16.75l7.56-4.35M3.5 11l5 3M7.9 5.4 10 12.15" />
    </>
  ),
  arrowRight: <path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowDown: <path d="m6.5 9 5.5 5.5L17.5 9" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  star: (
    <path d="m12 3.4 2.65 5.38 5.93.86-4.29 4.18 1.02 5.9L12 16.94l-5.31 2.78 1.02-5.9-4.29-4.18 5.93-.86L12 3.4Z" />
  ),
  volume: (
    <>
      <path d="M4 9.4h3.1L11.5 6v12l-4.4-3.4H4a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" />
      <path d="M15 9a4.3 4.3 0 0 1 0 6m2.7-8.8a8 8 0 0 1 0 11.6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5c2.8-.55 5.45.1 8 1.85 2.55-1.75 5.2-2.4 8-1.85v12.7c-2.8-.55-5.45.1-8 1.85-2.55-1.75-5.2-2.4-8-1.85V5.5Z" />
      <path d="M12 7.35v12.7M7.4 9.4c.8-.1 1.6.05 2.3.4m-2.3 2.8c.8-.1 1.6.05 2.3.4m6.9-3.6c-.8-.1-1.6.05-2.3.4m2.3 2.8c-.8-.1-1.6.05-2.3.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.1 1.9" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 7h15M9 7V4.5h6V7m3 0-1 12.5H7L6 7" />
      <path d="M10 10.75v5.1m4-5.1v5.1" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  alert: (
    <>
      <path d="M10.25 4.5 2.8 17.3a2 2 0 0 0 1.75 3h14.9a2 2 0 0 0 1.75-3L13.75 4.5a2 2 0 0 0-3.5 0Z" />
      <path d="M12 9v4.5m0 3.25h.01" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7.5v5h-5M4 16.5v-5h5" />
      <path d="M6.1 8.4A7.5 7.5 0 0 1 19.4 11M4.6 13A7.5 7.5 0 0 0 18 15.6" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.25" width="15" height="10.25" rx="2" />
      <path d="M8 10.25V7.5a4 4 0 0 1 8 0v2.75M12 14v3" />
    </>
  ),
  spark: (
    <>
      <path d="M11.2 3.25c.8 4.6 2.2 6.05 6.8 6.85-4.6.8-6 2.25-6.8 6.85-.8-4.6-2.2-6.05-6.8-6.85 4.6-.8 6-2.25 6.8-6.85Z" />
      <path d="M18.5 15c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5Z" />
    </>
  ),
  download: <path d="M12 3.5v11m-4-4 4 4 4-4M5 19.5h14" />,
  upload: <path d="M12 15.5v-11m-4 4 4-4 4 4M5 19.5h14" />,
  eye: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3.5 21 20.5M9.8 6.35A9.7 9.7 0 0 1 12 6c6 0 9.5 6 9.5 6a16.5 16.5 0 0 1-2.6 3.25M6 7.8A16 16 0 0 0 2.5 12S6 18 12 18c1.1 0 2.15-.2 3.1-.55" />
      <path d="M9.9 10.1a2.8 2.8 0 0 0 4.05 3.85" />
    </>
  ),
};

export type IconName = keyof typeof iconPaths;

interface IconProps {
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
  filled?: boolean;
  className?: string;
}

export function Icon({
  name,
  size = 24,
  strokeWidth = 1.8,
  filled = false,
  className = "",
}: IconProps) {
  const artwork = iconPaths[name];
  if (!artwork) return null;
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {artwork}
    </svg>
  );
}
