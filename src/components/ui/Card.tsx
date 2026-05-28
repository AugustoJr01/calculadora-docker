import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, description, children, className = '' }: CardProps) {
  return (
    <section className={`rounded-xl border border-slate-700 bg-slate-900/80 p-5 ${className}`}>
      {title ? <h3 className="text-sm font-semibold text-slate-100">{title}</h3> : null}
      {description ? <p className="mt-1 text-sm text-slate-400">{description}</p> : null}
      <div className={title || description ? 'mt-4' : ''}>{children}</div>
    </section>
  );
}
