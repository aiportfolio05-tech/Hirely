import {ChevronLeft, ChevronRight} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface HorizontalRailProps {
  children: ReactNode;
  itemCount: number;
  ariaLabel: string;
  helperLabel?: string;
  className?: string;
}

export function HorizontalRail({
  children,
  itemCount,
  ariaLabel,
  helperLabel = 'Swipe or scroll sideways',
  className = '',
}: HorizontalRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 1);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = track.scrollLeft;

    setCanPrev(left > 6);
    setCanNext(left < maxScroll - 6);

    const childrenNodes = Array.from(track.children) as HTMLElement[];
    if (childrenNodes.length === 0) return;

    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    childrenNodes.forEach((child, index) => {
      const distance = Math.abs(child.offsetLeft - left);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    if (left >= maxScroll - 6) {
      closestIndex = childrenNodes.length - 1;
    }

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, {passive: true});

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateScrollState)
        : null;
    resizeObserver?.observe(track);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      resizeObserver?.disconnect();
    };
  }, [updateScrollState, itemCount]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, itemCount - 1));
    const target = track.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({left: target.offsetLeft, behavior: 'smooth'});
  };

  const handleStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstChild = track.children[0] as HTMLElement | undefined;
    const stepSize = firstChild
      ? firstChild.getBoundingClientRect().width + 20
      : Math.max(280, track.clientWidth * 0.78);
    track.scrollBy({left: direction * stepSize, behavior: 'smooth'});
  };

  return (
    <div className={className}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-xs text-[#8C96A8]">{helperLabel}</p>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 mr-1"
            aria-label={`${ariaLabel} progress`}
          >
            {Array.from({length: itemCount}).map((_, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to item ${index + 1} of ${itemCount}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => scrollToIndex(index)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-6 bg-[#22C58B]'
                      : 'w-1.5 bg-white/20 hover:bg-white/35'
                  }`}
                />
              );
            })}
          </div>

          <div className="hidden items-center gap-1.5 md:flex">
            <button
              type="button"
              aria-label={`Scroll ${ariaLabel} left`}
              disabled={!canPrev}
              onClick={() => handleStep(-1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-[#11151D] text-[#F2F4F8] transition-colors hover:border-white/25 hover:bg-[#19202B] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${ariaLabel} right`}
              disabled={!canNext}
              onClick={() => handleStep(1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-[#11151D] text-[#F2F4F8] transition-colors hover:border-white/25 hover:bg-[#19202B] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className="rail-scroll relative -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-3 pt-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22C58B] focus-visible:rounded-xl"
      >
        {children}
      </div>
    </div>
  );
}
