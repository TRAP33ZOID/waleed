'use client';
import { cn } from '@/lib/utils';
import NumberFlow from '@number-flow/react';
import * as React from 'react';

type TimeUnitProps = {
  value: number;
  className?: string;
  formatDigits?: number;
};

function TimeUnit({ value, className, formatDigits = 2 }: TimeUnitProps) {
  const [showCaret, setShowCaret] = React.useState(true);
  const formattedValue = value.toString().padStart(formatDigits, '0');
  
  return (
    <div className="relative grid items-center justify-items-center text-center [grid-template-areas:'overlap'] *:[grid-area:overlap]">
      <span
        className={cn(
          showCaret ? 'caret-primary' : 'caret-transparent',
          'spin-hide w-[1.5em] bg-transparent text-center font-[inherit] text-transparent outline-hidden appearance-none'
        )}
        style={{ fontKerning: 'none' }}
      >
        {formattedValue}
      </span>
      <NumberFlow
        value={value}
        format={{
          useGrouping: false,
          minimumIntegerDigits: formatDigits,
          maximumFractionDigits: 0
        }}
        aria-hidden
        animated={true}
        onAnimationsStart={() => setShowCaret(false)}
        onAnimationsFinish={() => setShowCaret(true)}
        className={cn('pointer-events-none', className)}
        willChange
      />
    </div>
  );
}

export default function AnimatedClock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center space-x-2 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10 px-4 py-3 text-3xl font-mono font-semibold text-white">
        <TimeUnit value={hours} className="text-white" formatDigits={2} />
        <span className="text-white/60">:</span>
        <TimeUnit value={minutes} className="text-white" formatDigits={2} />
        <span className="text-white/60">:</span>
        <TimeUnit value={seconds} className="text-white" formatDigits={2} />
      </div>
    </div>
  );
}