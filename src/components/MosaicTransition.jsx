import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MosaicTransition() {
  const { state } = useApp();
  const triggerKey = state.activePage + '-' + state.theme;
  const [playGrid, setPlayGrid] = useState(false);

  useEffect(() => {
    // Re-trigger animation on every key change
    setPlayGrid(true);
    const t = setTimeout(() => setPlayGrid(false), 800);
    return () => clearTimeout(t);
  }, [triggerKey]);

  if (!playGrid) return null;

  // We use 25 cells for a nice grid
  return (
    <div className="mosaic-overlay">
      {Array.from({ length: 25 }).map((_, i) => {
        const delay = Math.random() * 0.25; // 0 to 250ms
        const isDark = state.theme === 'dark';
        return (
          <div
            key={i}
            className={`mosaic-cell ${isDark ? 'dark-cell' : 'light-cell'}`}
            style={{ animationDelay: `${delay}s` }}
          />
        );
      })}
    </div>
  );
}
