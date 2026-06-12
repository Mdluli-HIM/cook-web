type HandIconProps = {
  className?: string;
};

export function HandIcon({ className }: HandIconProps) {
  return (
    <svg
      viewBox="0 0 48 72"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M23 4C24.8 4 26 5.3 26 7.4V28.5H27.2V11.2C27.2 9.3 28.4 8 30.1 8C31.9 8 33 9.3 33 11.2V28.5H34.2V14.7C34.2 12.8 35.4 11.5 37.1 11.5C38.9 11.5 40 12.8 40 14.7V34.8C40 44.2 36.6 51.4 30.6 58.3L28.8 60.4C27.3 62.1 25.3 63 23.1 63H20.3C17.2 63 14.5 61.4 12.9 58.7L7.5 49.5C6.1 47.1 6.8 44.2 9 43.1C11.1 42.1 13.6 42.8 15 45L18.6 50.8V7.4C18.6 5.3 20 4 21.7 4H23Z"
        fill="#E5A244"
        stroke="#0B4F3C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
