import React, { useId } from "react";

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = "h-9 w-9 shrink-0",
}) => {
  const gradientId = useId().replace(/:/g, "");
  const stroke = `url(#${gradientId})`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E9BD1" />
          <stop offset="55%" stopColor="#1E9E45" />
          <stop offset="100%" stopColor="#7AE03A" />
        </linearGradient>
      </defs>
      <path
        d="M13 22 V38 C13 49 22 54 32 54 C42 54 51 49 51 38 V22"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M32 46 V17"
        stroke={stroke}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M32 8 L23 18 H41 Z" fill={stroke} />
    </svg>
  );
};
