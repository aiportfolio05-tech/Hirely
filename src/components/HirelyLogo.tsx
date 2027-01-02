interface HirelyLogoProps {
  size?: number;
  className?: string;
}

export function HirelyLogo({size = 28, className = ''}: HirelyLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M16 2.5L27 6.7V15.4C27 22.1 22.25 27.2 16 29.5C9.75 27.2 5 22.1 5 15.4V6.7L16 2.5Z"
        fill="#101A17"
        stroke="#22C58B"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 10.6V21.4M20.8 10.6V21.4"
        stroke="#F2F4F8"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M11.2 16.4L14.5 19.2L20.8 12.8"
        stroke="#22C58B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
