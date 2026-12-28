// Rachael's "R" mark, as drawn in the redesign. Decorative: the link around it carries the label.
export default function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <rect width="96" height="96" rx="22" fill="#1e1e1c" />
      <rect x="20.5" y="17" width="18.5" height="62" rx="5" fill="#fff" />
      <path
        fill="#c4704b"
        d="M46 17h10c9 0 16.3 7.3 16.3 16.250S65 49.500 56 49.500H46c-2.200 0-3.800-1.600-3.800-3.800V20.800c0-2.200 1.600-3.800 3.800-3.800z"
      />
      <path
        fill="#e4ddd3"
        d="M45.600 53H59c1 0 1.900.450 2.500 1.250l13.600 21.600c.900 1.400-.100 3.150-1.800 3.150H60.400c-1 0-1.900-.450-2.500-1.250L43.200 56.200C42.200 54.800 43.500 53 45.600 53z"
      />
    </svg>
  );
}
