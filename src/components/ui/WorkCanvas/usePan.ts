/**
 * Panning for WorkCanvas: drag with a fling, wheel/trackpad in both directions, and a glide
 * that brings a keyboard-focused tile to the centre. Writes only two custom properties
 * (--px, --py) on the stage; CSS wraps every tile around the cell with mod(), so nothing
 * re-renders while panning.
 */
import { type RefObject, useEffect } from 'react';
import { pan } from '../../motion/tokens';
import { bestStart, type PlacedTile, type Rect } from './layout';

/** Breathing room kept around the title, intro, hint and switch when placing tiles. */
const CLEAR_PAD = 24;

export function usePan(
  stageRef: RefObject<HTMLDivElement | null>,
  rootRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const stage = stageRef.current;
    const root = rootRef.current;
    if (!stage || !root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedColors = window.matchMedia('(forced-colors: active)');
    const glideMs = pan.glide * 1000;
    let px = 0;
    let py = 0;
    let vx = 0;
    let vy = 0;
    let target: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const write = () => {
      stage.style.setProperty('--px', `${px}px`);
      stage.style.setProperty('--py', `${py}px`);
    };

    // The stage fills the viewport below wherever it starts on the page.
    const measure = () => {
      const top = root.getBoundingClientRect().top + window.scrollY;
      root.style.setProperty('--stage-top', `${top}px`);
    };
    measure();
    window.addEventListener('resize', measure);

    // The frame is overflow: hidden, so focusing a tile near the edge would scroll it.
    // Panning is ours alone: put it straight back (focus then glides the tile in instead).
    const unscroll = () => {
      if (root.scrollTop || root.scrollLeft) root.scrollTo(0, 0);
    };
    root.addEventListener('scroll', unscroll);

    const tick = (time: number) => {
      const dt = last ? Math.min(time - last, 64) : 16;
      last = time;
      if (target) {
        const step = 1 - Math.exp(-dt / glideMs);
        px += (target.x - px) * step;
        py += (target.y - py) * step;
        if (Math.hypot(target.x - px, target.y - py) < 0.5) {
          px = target.x;
          py = target.y;
          target = null;
        }
      } else {
        px += vx * dt;
        py += vy * dt;
        const keep = Math.pow(pan.friction, dt / 16);
        vx *= keep;
        vy *= keep;
        if (Math.hypot(vx, vy) < pan.minSpeed) {
          vx = 0;
          vy = 0;
        }
      }
      write();
      if (target || vx || vy) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
      }
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const halt = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      vx = 0;
      vy = 0;
      target = null;
    };

    // ---- Cursor ----------------------------------------------------------
    // Set here, not in CSS: grab/grabbing/none only mean anything for a mouse, and the
    // stage is only interactive for one. Over a tile the big arrow replaces the pointer
    // (except in forced colours, where the arrow is hidden and the pointer stays).
    let overTile = false;
    const paintCursor = () => {
      const arrow = overTile && !dragging && !forcedColors.matches;
      if (arrow) stage.dataset.cursor = '';
      else delete stage.dataset.cursor;
      stage.style.cursor = dragging ? 'grabbing' : overTile ? (arrow ? 'none' : 'pointer') : 'grab';
    };

    // ---- Wordmark colour --------------------------------------------------
    // The giant title takes the colour of the tile under the pointer or keyboard focus.
    const tint = (tile: Element | null) => {
      const accent =
        tile instanceof HTMLElement ? tile.style.getPropertyValue('--color-accent') : '';
      if (accent) root.style.setProperty('--title-color', accent);
      else root.style.removeProperty('--title-color');
    };

    // ---- Drag ------------------------------------------------------------
    let press: { id: number; x: number; y: number; t: number } | null = null;
    let dragging = false;
    let dragged = false;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      halt();
      press = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp };
      dragging = false;
      dragged = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty('--cx', `${event.clientX - rect.left}px`);
      stage.style.setProperty('--cy', `${event.clientY - rect.top}px`);
      const tile = event.target instanceof Element ? event.target.closest('li') : null;
      if ((tile !== null) !== overTile) {
        overTile = tile !== null;
        paintCursor();
      }
      if (!dragging) tint(tile);
      if (!press || event.pointerId !== press.id) return;
      // The button was released somewhere we didn't hear about (another window, a dialog):
      // end the press instead of panning on plain hover.
      if (event.pointerType === 'mouse' && event.buttons === 0) {
        onPointerUp(event);
        return;
      }

      const dx = event.clientX - press.x;
      const dy = event.clientY - press.y;
      if (!dragging) {
        if (Math.hypot(dx, dy) < pan.dragThreshold) return;
        dragging = true;
        dragged = true;
        takeOver();
        stage.setPointerCapture(event.pointerId);
        stage.dataset.dragging = '';
        paintCursor();
      }
      const dt = Math.max(1, event.timeStamp - press.t);
      px -= dx;
      py -= dy;
      // Smoothed velocity for the fling.
      vx = 0.8 * (-dx / dt) + 0.2 * vx;
      vy = 0.8 * (-dy / dt) + 0.2 * vy;
      press = { id: press.id, x: event.clientX, y: event.clientY, t: event.timeStamp };
      write();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!press || event.pointerId !== press.id) return;
      const paused = event.timeStamp - press.t > 80;
      press = null;
      if (!dragging) return;
      dragging = false;
      delete stage.dataset.dragging;
      paintCursor();
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      if (reduce.matches || paused) {
        vx = 0;
        vy = 0;
      } else {
        run();
      }
    };

    // A drag that ends over a link must not follow it.
    const onClick = (event: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    };

    // Links and images are natively draggable; that would cancel the pan.
    const onDragStart = (event: DragEvent) => event.preventDefault();

    // ---- Wheel and trackpad -------------------------------------------------
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // Pinch zoom stays the browser's.
      const rect = stage.getBoundingClientRect();
      // Only while the canvas fills the viewport; otherwise the page scrolls as usual.
      if (rect.top < -1 || rect.bottom > window.innerHeight + 1) return;
      event.preventDefault();
      halt();
      takeOver();
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1;
      let dx = event.deltaX * scale;
      let dy = event.deltaY * scale;
      if (event.shiftKey && !dx) {
        dx = dy;
        dy = 0;
      }
      px += dx;
      py += dy;
      write();
    };

    // ---- Starting position -----------------------------------------------------
    // Until the visitor pans, keep the tiles where none covers the title, intro, hint or
    // the List view switch: worked out from the real sizes, so it holds on any screen.
    let interacted = false;
    const place = () => {
      if (interacted) return;
      const s = stage.getBoundingClientRect();
      if (!s.width || !s.height) return; // List view: nothing to place yet.
      const list = stage.querySelector('ul');
      const k = Number(list?.style.getPropertyValue('--k')) || 1;
      const tiles: PlacedTile[] = [...stage.querySelectorAll<HTMLElement>('ul > li')].map((li) => {
        const img = li.querySelector('img');
        const width = Number(img?.getAttribute('width')) || 1;
        const height = Number(img?.getAttribute('height')) || 1;
        return {
          u: Number(li.style.getPropertyValue('--u')),
          v: Number(li.style.getPropertyValue('--v')),
          w: Number(li.style.getPropertyValue('--w')),
          aspect: height / width,
          hideable: li.getAttribute('aria-hidden') === 'true',
        };
      });
      // The text itself (not its full-width block), so tiles can sit beside a short title.
      const keepClear: Rect[] = [...root.querySelectorAll('[data-keep-clear] > *')].map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const r = range.getBoundingClientRect();
        return {
          x: r.left - s.left - CLEAR_PAD,
          y: r.top - s.top - CLEAR_PAD,
          width: r.width + 2 * CLEAR_PAD,
          height: r.height + 2 * CLEAR_PAD,
        };
      });
      const start = bestStart({ width: s.width, height: s.height }, k, tiles, keepClear);
      px = start.x;
      py = start.y;
      const items = [...stage.querySelectorAll<HTMLElement>('ul > li')];
      items.forEach((li, index) => {
        if (start.hidden.includes(index)) li.dataset.sitOut = '';
        else delete li.dataset.sitOut;
      });
      write();
      stage.dataset.ready = '';
    };
    // The first pan ends automatic placement and brings back any tiles sitting out.
    const takeOver = () => {
      if (interacted) return;
      interacted = true;
      for (const li of stage.querySelectorAll<HTMLElement>('li[data-sit-out]')) {
        delete li.dataset.sitOut;
      }
    };
    const resized = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place);
    resized?.observe(stage);
    void document.fonts?.ready.then(place);

    // ---- Keyboard focus -----------------------------------------------------
    const onFocusIn = (event: FocusEvent) => {
      const element = event.target;
      if (!(element instanceof Element) || !element.matches(':focus-visible')) return;
      const tile = element.closest('li');
      if (!tile) return;
      tint(tile);
      const s = stage.getBoundingClientRect();
      const r = tile.getBoundingClientRect();
      const x = px + (r.left + r.width / 2 - (s.left + s.width / 2));
      const y = py + (r.top + r.height / 2 - (s.top + s.height / 2));
      halt();
      takeOver();
      if (reduce.matches) {
        px = x;
        py = y;
        write();
      } else {
        target = { x, y };
        run();
      }
    };

    const onPointerLeave = () => {
      overTile = false;
      paintCursor();
      tint(null);
    };
    const onFocusOut = () => tint(null);
    paintCursor();

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);
    stage.addEventListener('click', onClick, true);
    stage.addEventListener('dragstart', onDragStart);
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('focusin', onFocusIn);
    stage.addEventListener('focusout', onFocusOut);

    return () => {
      halt();
      resized?.disconnect();
      window.removeEventListener('resize', measure);
      root.removeEventListener('scroll', unscroll);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      stage.removeEventListener('click', onClick, true);
      stage.removeEventListener('dragstart', onDragStart);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('focusin', onFocusIn);
      stage.removeEventListener('focusout', onFocusOut);
    };
  }, [stageRef, rootRef]);
}
