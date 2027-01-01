import {useRef, type PointerEvent, type ReactNode} from 'react';

interface DepthCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function DepthCard({
  children,
  className = '',
  maxTilt = 3.2,
}: DepthCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    node.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    node.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    node.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    node.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`depth-card rounded-2xl ${className}`}
    >
      <div className="depth-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}
