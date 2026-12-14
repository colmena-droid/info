import React from "react";

// Iconos lineales sencillos (24×24).
const P: Record<string, React.ReactNode> = {
  birrete: (
    <>
      <path d="M2 9.5 12 5l10 4.5-10 4.5z" />
      <path d="M6 11.5v4.5c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.5" />
      <path d="M22 9.5v5" />
    </>
  ),
  libro: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
    </>
  ),
  edificio: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V8l7-4 7 4v13" />
      <path d="M9 21v-5h6v5" />
      <path d="M9 11h.01M15 11h.01" />
    </>
  ),
  calendario: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" />
    </>
  ),
  lista: (
    <>
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <path d="M9 4V2.8h6V4" />
      <path d="M8.5 10h7M8.5 14h7M8.5 18h4" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6" />
      <path d="M12 7.5h.01" />
    </>
  ),
  lapiz: (
    <>
      <path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z" />
      <path d="M13.5 6.5l4 4" />
    </>
  ),
  brote: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12C12 7.5 9 5 4 5c0 4.5 3 7 8 7z" />
      <path d="M12 14c0-4 2.6-6.5 8-6.5 0 4-2.6 6.5-8 6.5z" />
    </>
  ),
  matraz: (
    <>
      <path d="M9 3h6M10 3v6L4.5 19a1.6 1.6 0 0 0 1.4 2.4h12.2a1.6 1.6 0 0 0 1.4-2.4L14 9V3" />
      <path d="M7 15h10" />
    </>
  ),
  barras: (
    <>
      <path d="M3 21h18" />
      <rect x="5" y="12" width="3.5" height="6" rx="0.8" />
      <rect x="10.25" y="8" width="3.5" height="10" rx="0.8" />
      <rect x="15.5" y="4" width="3.5" height="14" rx="0.8" />
    </>
  ),
  personas: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16 14.2c3 .1 5 2.5 5 5.3" />
    </>
  ),
  periodico: (
    <>
      <path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z" />
      <path d="M17 9h3v10a2 2 0 0 1-2 2" />
      <path d="M7.5 9h6M7.5 12.5h6M7.5 16h4" />
    </>
  ),
  apreton: (
    <>
      <path d="M2 11l4-4 4 2 3-2 4 1 5 3" />
      <path d="M2 11l3 3M22 11l-3 3" />
      <path d="M8 14l2.5 2.5a1.4 1.4 0 0 0 2-2L10 12" />
      <path d="M11 17l1.5 1.5a1.4 1.4 0 0 0 2-2l-1-1" />
      <path d="M14.5 15.5a1.4 1.4 0 0 0 2-2L13 10" />
      <path d="M16.5 13.5 19 14" />
    </>
  ),
  documento: (
    <>
      <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" />
      <path d="M14 3v5h5" />
      <path d="m9 14.5 2 2 4-4" />
    </>
  ),
  grafica: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 6-7" />
      <path d="M16 7h4v4" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  cursor: (
    <>
      <path d="M5 3l14 7-6 1.8L10.5 18z" />
    </>
  ),
};

export type IconName = keyof typeof P;

export const Icon: React.FC<{ name: string; size: number; color: string; stroke?: number }> = ({
  name,
  size,
  color,
  stroke = 2,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {P[name]}
  </svg>
);
