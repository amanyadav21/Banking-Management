// Simple stroke icons (inline SVG) — koi icon library ki zaroorat nahi.

function baseProps(className) {
  return {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
}

export function ShieldIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3l7 2.8v5.4c0 4.4-3 7.4-7 8.8-4-1.4-7-4.4-7-8.8V5.8L12 3z" />
      <path d="m9 11.8 2.2 2.2L15.5 9.7" />
    </svg>
  );
}

export function BoltIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M13 2.5 4.5 13.5H11L9.8 21.5l8.7-11H12l1-8z" />
    </svg>
  );
}

export function ListIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M8.5 6h12M8.5 12h12M8.5 18h12" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </svg>
  );
}

export function WalletIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M16.5 14.5h.01" />
    </svg>
  );
}

export function CardIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M6.5 15h4" />
    </svg>
  );
}

export function UsersIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3.5 19.5c.8-2.8 3-4.2 5.5-4.2s4.7 1.4 5.5 4.2" />
      <path d="M16 5.1a3.5 3.5 0 0 1 0 5.9M17.6 15.4c1.9.6 3 2 3.4 4.1" />
    </svg>
  );
}

export function TransferIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4 7h12.5" />
      <path d="m13.5 3.5 3.5 3.5-3.5 3.5" />
      <path d="M20 17H7.5" />
      <path d="m10.5 13.5-3.5 3.5 3.5 3.5" />
    </svg>
  );
}

export function DepositIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3v10.5" />
      <path d="m7.5 9.5 4.5 4.5 4.5-4.5" />
      <path d="M4 17.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5" />
    </svg>
  );
}

export function LockIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <path d="M12 15v2" />
    </svg>
  );
}

export function HomeIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="m3.5 10.5 8.5-7 8.5 7" />
      <path d="M5.5 9.5v10a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1v-10" />
    </svg>
  );
}

export function PlusIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function SearchIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function MenuIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function CheckIcon({ className }) {
  return (
    <svg {...baseProps(className)}>
      <path d="m4.5 12.5 5 5L19.5 7" />
    </svg>
  );
}
