/**
 * Video: two honest modes.
 *
 * - `mode="player"` (default): native controls, never autoplays, captions required.
 * - `mode="ambient"`: a silent looping clip (e.g. a UI interaction). Always muted, no sound
 *   track to caption. Plays only when the user hasn't asked for reduced motion, and always
 *   has a visible Pause/Play button (WCAG 2.2.2: motion over 5 seconds must be stoppable).
 *
 * A11y notes:
 * - `label` names the video for assistive tech, via a visually hidden <figcaption>.
 * - Nothing ever autoplays with sound.
 * - Ambient clips start paused in the prerendered HTML and only play after hydration, so
 *   no-JS and reduced-motion users get the poster frame.
 */
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { IconButton } from '../IconButton';
import styles from './Video.module.css';

export interface VideoSource {
  src: string;
  type: string;
}

interface BaseProps {
  sources: VideoSource[];
  label: string;
  poster?: string;
  width: number;
  height: number;
}

export type VideoProps = BaseProps &
  (
    | { mode?: 'player'; captions: { src: string; srcLang: string; label: string } }
    | { mode: 'ambient'; captions?: never }
  );

export function Video(props: VideoProps) {
  const { sources, label, poster, width, height } = props;
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const ambient = props.mode === 'ambient';
  const [playing, setPlaying] = useState(false);

  // Drive the element; React state follows the element's own play/pause events.
  useEffect(() => {
    const video = ref.current;
    if (!ambient || !video) return;
    if (reduceMotion) video.pause();
    else video.play().catch(() => undefined);
  }, [ambient, reduceMotion]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  // Named by a (visually hidden) figcaption rather than aria-label on <video>, which
  // assistive tech supports unevenly.
  const caption = <figcaption className="visually-hidden">{label}</figcaption>;

  if (!ambient) {
    return (
      <figure className={styles.figure}>
        <video
          ref={ref}
          className={styles.video}
          controls
          preload="metadata"
          poster={poster}
          width={width}
          height={height}
          playsInline
        >
          {sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
          <track
            kind="captions"
            src={props.captions.src}
            srcLang={props.captions.srcLang}
            label={props.captions.label}
            default
          />
        </video>
        {caption}
      </figure>
    );
  }

  return (
    <figure className={`${styles.figure} ${styles.ambient}`}>
      <video
        ref={ref}
        className={styles.video}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        preload="metadata"
        poster={poster}
        width={width}
        height={height}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>
      <div className={styles.control}>
        <IconButton
          label={playing ? `Pause: ${label}` : `Play: ${label}`}
          icon={playing ? 'pause' : 'play'}
          onPress={toggle}
        />
      </div>
      {caption}
    </figure>
  );
}
