import { MapPin } from 'lucide-react';
import type { Experience } from '@/data/resume';

type TimelineItemProps = {
  item: Experience;
  isLast: boolean;
};

export function TimelineItem({ item, isLast }: TimelineItemProps) {
  return (
    <li className="relative ps-8 pb-10 last:pb-0 sm:ps-10">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute start-[6px] top-3 -bottom-2 w-px bg-gradient-to-b from-black/15 via-black/15 to-transparent dark:from-white/15 dark:via-white/15 sm:start-[7px]"
        />
      )}

      <span
        aria-hidden="true"
        className="absolute start-0 top-[6px] h-3 w-3 animate-pulse-ring rounded-full bg-accent-500 ring-4 ring-secondary dark:ring-primary sm:start-[1px]"
      />

      <div className="reveal">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-base font-bold text-primary dark:text-secondary sm:text-lg">
            {item.role}
          </h3>
          <p className="text-xs text-muted ltr:font-mono">
            {item.period}
            <span className="mx-1.5 text-black/30 dark:text-white/30">·</span>
            {item.location}
          </p>
        </div>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-accent-600 ltr:italic dark:text-accent-400">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>
            {item.company}
            {item.companyNote && (
              <span className="text-muted not-italic"> · {item.companyNote}</span>
            )}
          </span>
        </p>

        <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-primary/80 dark:text-secondary/80">
          {item.bullets.map((b, i) => (
            <li key={i} className="relative ps-5">
              <span
                aria-hidden="true"
                className="absolute start-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-accent-400/80"
              />
              {b}
            </li>
          ))}
        </ul>
      </div>

    </li>
  );
}
