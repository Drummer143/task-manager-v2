import { act, render, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Popover } from './Popover';

it('probe: Esc with focus in the text asks to close', async () => {
  const onOpenChange = vi.fn();
  render(
    <>
      <div contentEditable suppressContentEditableWarning data-testid="text">
        Read <a href="#x">x</a>
      </div>
      <Popover aria-label="Link" open anchor={() => document.querySelector('a')} autoFocus={false} onOpenChange={onOpenChange}>
        Card
      </Popover>
    </>,
  );
  await screen.findByRole('dialog');
  await new Promise((r) => requestAnimationFrame(r));
  await new Promise((r) => setTimeout(r));
  const text = screen.getByTestId('text');
  act(() => text.focus());
  act(() => {
    text.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  });
  await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
});
