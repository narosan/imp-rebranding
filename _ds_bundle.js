:root{
--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:24px;
--space-6:32px;--space-7:48px;--space-8:64px;--space-9:96px;--space-10:128px;

--radius-sm:4px;--radius-md:8px;--radius-lg:16px;--radius-full:999px;

--container-max:1240px;
--container-pad:clamp(20px,5vw,64px);

--border-w:1.5px;--border-w-thick:2.5px;

--shadow-glow-neon:0 0 0 var(--border-w) var(--color-neon), 0 0 24px color-mix(in oklch, var(--color-neon) 55%, transparent);
--shadow-glow-purple:0 0 0 var(--border-w) var(--color-purple), 0 0 24px color-mix(in oklch, var(--color-purple) 55%, transparent);
--shadow-card:0 12px 32px color-mix(in oklch, black 45%, transparent);

--ease-standard:cubic-bezier(.4,0,.2,1); /* @kind other */
--dur-fast:120ms; /* @kind other */
--dur-base:200ms; /* @kind other */
--dur-slow:360ms; /* @kind other */
}
