import { afterEach, describe, expect, it, vi } from 'vitest';
import { consoleNoteArgs, type ConsoleNote } from './consoleNote';

const note: ConsoleNote = {
  greeting: 'Hi.',
  body: 'About the site.',
  kit: 'Kit:',
  email: 'Email:',
};

describe('consoleNoteArgs', () => {
  it('has one style for every %c', () => {
    const [format, ...styles] = consoleNoteArgs(note, 'https://example.com/kit', 'a@b.c');
    expect(format?.match(/%c/g)).toHaveLength(styles.length);
  });

  it('says hello, points to the kit and gives the email', () => {
    const [format] = consoleNoteArgs(note, 'https://example.com/kit', 'a@b.c');
    expect(format).toContain('Hi.');
    expect(format).toContain('Kit: https://example.com/kit');
    expect(format).toContain('Email: a@b.c');
  });

  it('leaves the email line out when there is no email', () => {
    const [format] = consoleNoteArgs(note, 'https://example.com/kit', null);
    expect(format).not.toContain('Email:');
  });
});

describe('printConsoleNote', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.resetModules();
  });

  it('prints once, however many times it is called', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    const { printConsoleNote } = await import('./consoleNote');
    printConsoleNote(note, '/kit', null);
    printConsoleNote(note, '/kit', null);
    expect(info).toHaveBeenCalledTimes(1);
  });
});
