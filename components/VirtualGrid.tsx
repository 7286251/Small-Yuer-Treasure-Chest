import React, { useState, useEffect, useRef, useMemo } from 'react';

interface VirtualGridProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  scrollContainerRef?: React.RefObject<HTMLDivElement>; 
}

const GAP = 24; 

export const VirtualGrid = <T extends { id: string }>({ items, renderItem, scrollContainerRef }: VirtualGridProps<T>) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(800);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const target = scrollContainerRef?.current || window;
    
    const updateState = () => {
        if (scrollContainerRef?.current) {
            setScrollTop(scrollContainerRef.current.scrollTop);
            setViewportHeight(scrollContainerRef.current.clientHeight);
        } else {
            setScrollTop(window.scrollY);
            setViewportHeight(window.innerHeight);
        }
    };

    updateState();

    const handleScroll = () => requestAnimationFrame(updateState);
    const handleResize = () => requestAnimationFrame(updateState);

    target.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    
    return () => {
      target.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollContainerRef]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (let entry of entries) {
         setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const columns = useMemo(() => {
      if (containerWidth === 0) return 1;
      if (containerWidth >= 1500) return 5;
      if (containerWidth >= 1200) return 4;
      if (containerWidth >= 900) return 3;
      if (containerWidth >= 600) return 2;
      return 1;
  }, [containerWidth]);

  const itemHeight = useMemo(() => {
      if (containerWidth <= 0) return 380; 
      
      const totalGap = (columns - 1) * GAP;
      const cardWidth = (containerWidth - totalGap) / columns;
      
      // Aspect Ratio 16:10 for image + approx 180px for content (thicker font/padding)
      return (cardWidth * 10 / 16) + 180; 
  }, [containerWidth, columns]);

  const totalRows = Math.ceil(items.length / columns);
  const totalHeight = totalRows * itemHeight + (Math.max(0, totalRows - 1)) * GAP;

  const buffer = 3; 
  const startRow = Math.max(0, Math.floor(scrollTop / (itemHeight + GAP)) - buffer);
  const visibleRowCount = Math.ceil(viewportHeight / (itemHeight + GAP)) + 2 * buffer;
  const endRow = Math.min(totalRows, startRow + visibleRowCount);

  const visibleItems = useMemo(() => {
      if (containerWidth === 0) return [];
      const start = startRow * columns;
      const end = endRow * columns;
      return items.slice(start, end);
  }, [startRow, endRow, columns, items, containerWidth]);

  const paddingTop = startRow * (itemHeight + GAP);

  return (
    <div 
        ref={containerRef} 
        style={{ 
            height: `${totalHeight}px`, 
            position: 'relative',
        }}
    >
       {containerWidth > 0 && (
           <div 
              className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
              style={{ 
                  transform: `translateY(${paddingTop}px)`,
                  willChange: 'transform'
              }}
           >
              {visibleItems.map(item => (
                 <div key={item.id} style={{ height: `${itemHeight}px` }}>
                     {renderItem(item)}
                 </div>
              ))}
           </div>
       )}
    </div>
  );
};