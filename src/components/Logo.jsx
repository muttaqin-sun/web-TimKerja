import { useId } from "react";
import { cn } from "./ui";

export function LogoMark({ className = "h-10 w-10" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `logo-g-${uid}`;
  const clipId = `logo-c-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="TimKerja"
    >
      <defs>
        <linearGradient id={gradientId} x1="8" y1="4" x2="56" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3b95ff" />
          <stop offset="0.55" stopColor="#0f6bea" />
          <stop offset="1" stopColor="#0a46c9" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill={`url(#${gradientId})`} />

        <path
          d="M-2-2h31C27 8 19 15 8 18 4.4 19.1 1.4 20-2 21.6V-2Z"
          fill="#d8ecff"
          opacity="0.38"
        />
        <path
          d="M66 66H34c3.2-8 10-14.6 19.2-17.2 4.6-1.3 8.6-3 12.8-5.6V66Z"
          fill="#8ec5ff"
          opacity="0.32"
        />

        <g fill="#ffffff">
          <g opacity="0.84">
            <circle cx="18" cy="30.2" r="5.6" />
            <path d="M8.3 43.5c0-4.9 4-8.8 8.9-8.8 2.2 0 4.2.8 5.8 2.1a11.7 11.7 0 0 0-2 6.7c0 1 .1 2 .4 2.9H11.7c-2 0-3.4-1.2-3.4-2.9Z" />
          </g>
          <g opacity="0.84">
            <circle cx="46" cy="30.2" r="5.6" />
            <path d="M55.7 43.5c0-4.9-4-8.8-8.9-8.8-2.2 0-4.2.8-5.8 2.1a11.7 11.7 0 0 1 2 6.7c0 1-.1 2-.4 2.9h10.5c2 0 3.4-1.2 3.4-2.9Z" />
          </g>

          <circle cx="32" cy="25.6" r="8.7" />
          <path d="M19.3 45.3c0-7 5.7-12.6 12.7-12.6s12.7 5.6 12.7 12.6c0 2.8-2 4.7-4.8 4.7H24.1c-2.8 0-4.8-1.9-4.8-4.7Z" />
        </g>

        <ellipse cx="20" cy="12" rx="16" ry="7" fill="#ffffff" opacity="0.08" />
      </g>
    </svg>
  );
}

export function Logo({
  className,
  markClassName = "h-10 w-10",
  textClassName = "text-xl",
  light = false,
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} />
      <span
        className={cn("font-extrabold tracking-[-0.03em]", textClassName, light ? "text-white" : "text-ink")}
      >
        Tim
        <span className={light ? "text-brand-300" : "text-brand-600"}>Kerja</span>
      </span>
    </span>
  );
}
