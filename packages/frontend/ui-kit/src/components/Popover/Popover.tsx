import React, { cloneElement, isValidElement, useEffect, useEffectEvent, useId, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import * as popover from '@zag-js/popover';
import { mergeProps, normalizeProps, useMachine } from '@zag-js/react';
import { cx } from '../../utils';
import { raw } from '../../tokens';
import { XIcon } from '../../icons';
import { useMessages } from '../../messages';
import { positionerStyle, useCloseWhenDetached, useExclusiveOverlay, usePresence } from '../../overlay';
import { IconButton } from '../Button';
import { Surface } from '../Surface';
import styles from './Popover.module.scss';

/**
 * What a popover without a trigger stands by: an element, or a rect with the
 * element it belongs to (a range of text, measured by the caller). The element
 * is what scrolls and moves — the popover follows it and closes when it leaves
 * the visible area.
 */
export type PopoverAnchor = HTMLElement | { getBoundingClientRect(): DOMRect; contextElement: HTMLElement };

export interface PopoverProps {
  /** Controlled open state; omit it and the popover keeps its own. */
  open?: boolean;
  onOpenChange?(open: boolean): void;
  defaultOpen?: boolean;
  /** Any kit button (or element) — it gets the ref-free props it needs: aria, id, the toggle. */
  trigger?: React.ReactElement;
  /**
   * Instead of a trigger: what the popover stands by — a link in the text, a
   * selection. Read on every position update; a new function (another anchor)
   * moves the popover there. Without a trigger the popover is controlled:
   * `open` and `onOpenChange`.
   */
  anchor?: () => PopoverAnchor | null;
  /**
   * A click inside it does not close the popover; default — the anchor's
   * element. The editor for a link's card: a click in the text moves the caret,
   * and the caller decides by it — into another link or out of the links.
   */
  keepOpenWithin?: () => Element | null;
  side?: 'bottom' | 'top' | 'right' | 'left';
  align?: 'start' | 'end';
  /** A header with the title and ×. Without it the popover needs `aria-label`. */
  title?: string;
  /** Actions at the bottom right, over a hairline. */
  footer?: React.ReactNode;
  /** 300 or 360 px. Bigger than 360 × 320 is not a popover but a panel (spec). */
  width?: 'default' | 'wide';
  /** What gets focus on open; default — the first interactive element. */
  initialFocus?: React.RefObject<HTMLElement | null>;
  /**
   * `false` — the popover opens and focus stays where it is: a link's card
   * shown while the caret is in the link, the user still typing. Tab does not
   * reach it then; the caller moves focus in when the user asks.
   */
  autoFocus?: boolean;
  'aria-label'?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * A non-modal panel tied to an element (spec: Popover): a short choice, a
 * setting, an explanation with a link. Behavior — Zag's popover machine
 * (position, focus, Tab out, close); look — ours. One overlay at a time; it
 * closes when its trigger scrolls out of view; Esc closes it and the Esc
 * ladder does not take a second step.
 */
export const Popover: React.FC<PopoverProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  trigger,
  anchor,
  keepOpenWithin,
  side = 'bottom',
  align = 'start',
  title,
  footer,
  width = 'default',
  initialFocus,
  autoFocus = true,
  'aria-label': ariaLabel,
  className,
  children,
}) => {
  const messages = useMessages();
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Zag keeps the functions it got on open for as long as the popover is open
  // (its autoUpdate, the outside-click layer); they read the latest ones here.
  // Else a re-rendered anchor — a link the editor drew anew — is asked of its
  // old, detached element, and the popover jumps to the corner.
  const latest = useRef({ anchor, keepOpenWithin });

  useLayoutEffect(() => {
    latest.current = { anchor, keepOpenWithin };
  });

  const currentAnchor = () => latest.current.anchor?.() ?? null;

  const service = useMachine(popover.machine, {
    id: useId(),
    open,
    defaultOpen,
    onOpenChange: (details) => onOpenChange?.(details.open),
    initialFocusEl: initialFocus ? () => initialFocus.current : undefined,
    autoFocus,
    // The anchor's element counts as inside, as a trigger does
    persistentElements:
      keepOpenWithin || anchor
        ? [() => latest.current.keepOpenWithin?.() ?? anchorElement(currentAnchor())]
        : undefined,
    positioning: {
      getAnchorElement: anchor ? currentAnchor : undefined,
      placement: `${side}-${align}`,
      gutter: raw['menu-offset'],
      overflowPadding: raw['overlay-margin'],
      flip: true,
      slide: true,
    },
  });
  const api = popover.connect(service, normalizeProps);
  const positioner = api.getPositionerProps();
  const close = () => api.setOpen(false);
  const mounted = usePresence(api.open, contentRef);

  const getTrigger = () =>
    anchor ? anchorElement(currentAnchor()) : document.getElementById(api.getTriggerProps().id as string);

  useExclusiveOverlay(api.open, close);
  useCloseWhenDetached(api.open, getTrigger, close, anchor);

  // Zag follows the anchor's element as it scrolls or resizes; another anchor
  // (the caret went to another link) it learns of here.
  const reposition = useEffectEvent(() => api.open && api.reposition());

  useEffect(() => {
    if (anchor) {
      reposition();
    }
  }, [anchor]);

  const triggerElement = isValidElement<Record<string, unknown>>(trigger)
    ? cloneElement(trigger, mergeProps(trigger.props, api.getTriggerProps()))
    : trigger;

  return (
    <>
      {triggerElement}
      {mounted &&
        createPortal(
          // data-layer: triggers under the popover get no tooltips (spec 10).
          <div {...positioner} style={positionerStyle(positioner.style)} data-layer="">
            {/* Always the default surface, wherever it opens from. */}
            <Surface tone="default" asChild>
              <div
                {...api.getContentProps()}
                ref={contentRef}
                // Zag hides it on close at once; it stays for the exit animation.
                hidden={!mounted}
                aria-label={title ? undefined : ariaLabel}
                className={cx(styles.content, width === 'wide' && styles.wide, !title && styles.untitled, className)}
              >
                {title && (
                  <div className={styles.header}>
                    <h2 {...api.getTitleProps()} className={styles.title}>
                      {title}
                    </h2>
                    <IconButton
                      {...api.getCloseTriggerProps()}
                      className={styles.close}
                      size="sm"
                      icon={<XIcon />}
                      label={messages.close}
                    />
                  </div>
                )}
                <div className={styles.body}>{children}</div>
                {footer && <div className={styles.footer}>{footer}</div>}
              </div>
            </Surface>
          </div>,
          document.body,
        )}
    </>
  );
};

const anchorElement = (anchor: PopoverAnchor | null): HTMLElement | null =>
  anchor instanceof HTMLElement ? anchor : (anchor?.contextElement ?? null);
