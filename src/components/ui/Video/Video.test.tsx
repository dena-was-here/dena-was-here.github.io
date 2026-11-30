import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { setReducedMotion } from '../../../../tests/utils/reducedMotion';
import { Video } from '.';

const sources = [{ src: '/clip.mp4', type: 'video/mp4' }];
const size = { width: 1600, height: 900 };

// jsdom doesn't implement media playback.
let paused = true;
beforeEach(() => {
  paused = true;
  // Like a real element: update state, then fire the media event React listens to.
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(async function (
    this: HTMLMediaElement,
  ) {
    paused = false;
    this.dispatchEvent(new Event('play'));
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    paused = true;
    this.dispatchEvent(new Event('pause'));
  });
  vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockImplementation(() => paused);
});
afterEach(() => vi.restoreAllMocks());

const renderAmbient = () =>
  render(<Video mode="ambient" label="Checkout flow" sources={sources} {...size} />);

describe('Video', () => {
  describe('variants', () => {
    it('player mode has native controls, captions and never autoplays', () => {
      const { container } = render(
        <Video
          label="Walkthrough"
          sources={sources}
          captions={{ src: '/c.vtt', srcLang: 'en', label: 'English' }}
          {...size}
        />,
      );
      const video = container.querySelector('video');
      expect(video).toHaveAttribute('controls');
      expect(video).not.toHaveAttribute('autoplay');
      expect(container.querySelector('track[kind="captions"]')).toBeInTheDocument();
    });

    it('ambient mode is muted and looping', () => {
      const { container } = renderAmbient();
      const video = container.querySelector('video') as HTMLVideoElement;
      expect(video.muted).toBe(true);
      expect(video).toHaveAttribute('loop');
    });
  });

  describe('roles and names', () => {
    it('has a pause button named after the clip', async () => {
      renderAmbient();
      expect(
        await screen.findByRole('button', { name: 'Pause: Checkout flow' }),
      ).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('pauses and resumes from the keyboard', async () => {
      const user = userEvent.setup();
      renderAmbient();
      await screen.findByRole('button', { name: 'Pause: Checkout flow' });
      await user.tab();
      await user.keyboard('{Enter}');
      expect(screen.getByRole('button', { name: 'Play: Checkout flow' })).toBeInTheDocument();
      await user.keyboard('{Enter}');
      expect(
        await screen.findByRole('button', { name: 'Pause: Checkout flow' }),
      ).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderAmbient();
      await act(async () => undefined);
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('does not play ambient clips when the user prefers reduced motion', async () => {
      setReducedMotion(true);
      renderAmbient();
      await act(async () => undefined);
      expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
      expect(screen.getByRole('button', { name: 'Play: Checkout flow' })).toBeInTheDocument();
    });
  });
});
