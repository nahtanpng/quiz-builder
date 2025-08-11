import Link from 'next/link';

import { ReactNode } from 'react';

export default function Button({
  children,
  href,
  onClick,
  className,
}: {
  children: ReactNode;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-xl mb-6 flex ${className}`}>
      {href ? (
        <Link
          href={href}
          className="flex items-center px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-zinc-200 hover:text-zinc-950 transition-colors mb-4 gap-2 cursor-pointer"
        >
          {children}
        </Link>
      ) : (
        <button
          className="flex items-center px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-zinc-200 hover:text-zinc-950 transition-colors mb-4 gap-2 cursor-pointer"
          onClick={onClick}
        >
          {children}
        </button>
      )}
    </div>
  );
}
