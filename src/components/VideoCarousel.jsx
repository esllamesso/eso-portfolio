import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { assetUrl } from '../lib/assets.js';

const AUTO_ADVANCE_MS = 5000;
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * One vertical video. It plays muted while it is mostly in view (inside the track and the
 * viewport) and pauses otherwise; files load only when first played. Clicking toggles play.
 */
function VideoCard({ item, soundOn, onToggleSound }) {
  const videoRef = useRef(null);
  const src = assetUrl(`videos/${item.file}`);
  const poster = item.poster ? assetUrl(`videos/${item.poster}`) : undefined;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6 && !prefersReducedMotion()) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !soundOn;
    if (soundOn) video.play().catch(() => {});
  }, [soundOn]);

  if (!src) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <figure className="video-card">
      <div className="video-card__frame">
        <video
          ref={videoRef}
          className="video-card__video"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={item.title}
          onClick={togglePlay}
        />
        <button
          type="button"
          className="video-card__sound"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? `Mute ${item.title}` : `Play ${item.title} with sound`}
        >
          {soundOn ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
        </button>
      </div>
      <figcaption className="video-card__caption">
        <span className="video-card__title">{item.title}</span>
        {item.meta && <span className="video-card__meta">{item.meta}</span>}
      </figcaption>
    </figure>
  );
}

/*
 * Horizontal, swipeable carousel of vertical videos: arrows, dots, and a gentle auto-advance
 * that pauses on hover, keyboard focus, while a video has sound on, or with reduced motion.
 */
export default function VideoCarousel({ title, note, items }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [stops, setStops] = useState([0]);
  const [active, setActive] = useState(0);
  const [soundIndex, setSoundIndex] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Scroll positions a card can snap to (the last ones collapse into the end of the track).
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const positions = [...track.children].map((child) => Math.min(child.offsetLeft, max));
    setStops(positions.filter((left, index) => index === 0 || left - positions[index - 1] > 4));
  }, []);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [measure]);

  // Auto-advance only while the carousel is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const onScroll = () => {
    const left = trackRef.current.scrollLeft;
    let nearest = 0;
    stops.forEach((stop, index) => {
      if (Math.abs(stop - left) < Math.abs(stops[nearest] - left)) nearest = index;
    });
    setActive(nearest);
  };

  const goTo = useCallback(
    (index) => {
      const next = (index + stops.length) % stops.length;
      trackRef.current?.scrollTo({ left: stops[next], behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [stops],
  );

  const paused = !inView || hovered || focused || soundIndex !== null || stops.length < 2;
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(active + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, active, goTo]);

  return (
    <div
      ref={rootRef}
      className="video-showcase reveal"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="video-showcase__head">
        <div>
          <h3 className="projects-more__title video-showcase__title">{title}</h3>
          {note && <p className="video-showcase__note">{note}</p>}
        </div>
        {stops.length > 1 && (
          <div className="video-showcase__nav">
            <button type="button" className="video-showcase__btn" onClick={() => goTo(active - 1)} aria-label="Previous videos">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="video-showcase__btn" onClick={() => goTo(active + 1)} aria-label="Next videos">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <ul className="video-track" ref={trackRef} onScroll={onScroll} aria-label={title}>
        {items.map((item, index) => (
          <li className="video-track__item" key={item.file}>
            <VideoCard
              item={item}
              soundOn={soundIndex === index}
              onToggleSound={() => setSoundIndex((current) => (current === index ? null : index))}
            />
          </li>
        ))}
      </ul>

      {stops.length > 1 && (
        <div className="video-dots" role="group" aria-label="Carousel position">
          {stops.map((stop, index) => (
            <button
              type="button"
              key={stop}
              className={index === active ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Go to position ${index + 1} of ${stops.length}`}
              aria-current={index === active}
            />
          ))}
        </div>
      )}
    </div>
  );
}
