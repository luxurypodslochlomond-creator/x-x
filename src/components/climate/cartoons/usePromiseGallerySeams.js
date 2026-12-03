import { useEffect } from 'react';

// Preserve the designed gallery's touching desktop seams after real captions wrap.
export default function usePromiseGallerySeams(root, ready) {
  useEffect(() => {
    const container = root.current;
    if (!container || !ready) return;
    const stage = container.querySelector('.g11-stage');
    const pairs = [['headlight', 'cocktail'], ['aloe', 'wheel']];
    let first, second, disposed = false;
    const sync = () => {
      const height = stage.getBoundingClientRect().height;
      pairs.forEach(([upper, lower]) => {
        const item = stage.querySelector(`[data-slot="${lower}"]`);
        const above = stage.querySelector(`[data-slot="${upper}"] .g11-photo`);
        if (!item || !above) return;
        item.style.top = ''; item.style.height = '';
        if (container.clientWidth < 901 || stage.dataset.count !== '5' || !height) return;
        const photo = item.querySelector('.g11-photo');
        const metrics = window.getComputedStyle(item);
        const top = parseFloat(metrics.top), size = parseFloat(metrics.height);
        const gap = photo.getBoundingClientRect().top - above.getBoundingClientRect().bottom;
        if (Math.abs(gap) < .5) return;
        item.style.top = `${(top - gap) / height * 100}%`;
        item.style.height = `${(size + gap) / height * 100}%`;
      });
    };
    const schedule = () => {
      if (disposed || first) return;
      first = setTimeout(() => {
        sync();
        second = setTimeout(() => { first = null; sync(); }, 300);
      }, 0);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    document.fonts?.ready.then(schedule);
    schedule();
    return () => { disposed = true; observer.disconnect(); clearTimeout(first); clearTimeout(second); };
  }, [root, ready]);
}