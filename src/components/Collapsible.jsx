import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

// The first non-transparent background up the tree, so the fade blends into the section.
function backgroundBehind(element) {
  for (let node = element; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== 'transparent' && !color.startsWith('rgba(0, 0, 0, 0)')) return color;
  }
  return '#ffffff';
}

/*
 * Shows the first row and half of the second, fading out under a gradient with a centred
 * "show all" button. Rows are the elements marked `data-row-item`, grouped by their top edge.
 * With a single row there is nothing to hide, so the content is shown as is.
 */
export default function Collapsible({ children, moreLabel, lessLabel = 'Show less' }) {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const innerRef = useRef(null);
  const contentId = useId();
  const [open, setOpen] = useState(false);
  const [collapsedHeight, setCollapsedHeight] = useState(null);
  const [fullHeight, setFullHeight] = useState(null);

  const measure = useCallback(() => {
    const content = contentRef.current;
    if (!content) return;
    const items = [...content.querySelectorAll('[data-row-item]')];
    const rows = [];
    items.forEach((item) => {
      // offsetTop ignores the reveal transform, so rows are measured at their final place
      let top = 0;
      for (let node = item; node && node !== content; node = node.offsetParent) top += node.offsetTop;
      const row = rows.find((entry) => Math.abs(entry.top - top) < 4);
      if (row) row.height = Math.max(row.height, item.offsetHeight);
      else rows.push({ top, height: item.offsetHeight });
    });
    rows.sort((a, b) => a.top - b.top);
    setFullHeight(innerRef.current.offsetHeight);
    setCollapsedHeight(rows.length > 1 ? Math.round(rows[1].top + rows[1].height / 2) : null);
    rootRef.current?.style.setProperty('--fade-color', backgroundBehind(rootRef.current));
  }, []);

  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(innerRef.current); // the inner box keeps its natural height while clipped
    return () => observer.disconnect();
  }, [measure]);

  const collapsible = collapsedHeight !== null && collapsedHeight < fullHeight - 8;
  const collapsed = collapsible && !open;

  const close = () => {
    setOpen(false);
    // Keep the block in view when it shrinks back
    const top = rootRef.current.getBoundingClientRect().top;
    if (top < 0) window.scrollBy({ top: top - 96, behavior: 'smooth' });
  };

  return (
    <div ref={rootRef} className={`collapsible ${collapsed ? 'is-collapsed' : ''}`}>
      <div
        ref={contentRef}
        id={contentId}
        className="collapsible__content"
        style={collapsible ? { maxHeight: collapsed ? collapsedHeight : fullHeight } : undefined}
        // Tabbing into a hidden card opens the block instead of scrolling inside it
        onFocus={() => collapsed && setOpen(true)}
      >
        <div ref={innerRef} className="collapsible__inner">
          {children}
        </div>
      </div>

      {collapsible && (
        <div className="collapsible__toggle">
          <button
            type="button"
            className="collapsible__button"
            aria-expanded={open}
            aria-controls={contentId}
            onClick={open ? close : () => setOpen(true)}
          >
            {open ? lessLabel : moreLabel}
            {open ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
