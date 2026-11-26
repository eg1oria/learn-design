type IconProps = { size?: number; className?: string };

function Svg({
  size = 16,
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
);

export const XIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ArrowLeftIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Svg>
);

export const ChevronUpIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 15l6-6 6 6" />
  </Svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 9l6 6 6-6" />
  </Svg>
);

export const StarIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
  </Svg>
);

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);

export const SwapIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />
  </Svg>
);

export const ResetIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
  </Svg>
);

export const LockIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </Svg>
);

export const AlertIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 8v4.5M12 16h.01" />
  </Svg>
);

/* Иконки выравнивания — как в панели Design в Figma */
export const AlignLeftIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 3v18" />
    <rect x="8" y="6" width="11" height="4" rx="1" />
    <rect x="8" y="14" width="7" height="4" rx="1" />
  </Svg>
);
export const AlignHCenterIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v18" />
    <rect x="5" y="6" width="14" height="4" rx="1" />
    <rect x="7.5" y="14" width="9" height="4" rx="1" />
  </Svg>
);
export const AlignRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 3v18" />
    <rect x="5" y="6" width="11" height="4" rx="1" />
    <rect x="9" y="14" width="7" height="4" rx="1" />
  </Svg>
);
export const AlignTopIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 4h18" />
    <rect x="6" y="8" width="4" height="11" rx="1" />
    <rect x="14" y="8" width="4" height="7" rx="1" />
  </Svg>
);
export const AlignVCenterIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12h18" />
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="7.5" width="4" height="9" rx="1" />
  </Svg>
);
export const AlignBottomIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 20h18" />
    <rect x="6" y="5" width="4" height="11" rx="1" />
    <rect x="14" y="9" width="4" height="7" rx="1" />
  </Svg>
);
export const DistributeHIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 4v16M21 4v16" />
    <rect x="9.5" y="7" width="5" height="10" rx="1" />
  </Svg>
);
