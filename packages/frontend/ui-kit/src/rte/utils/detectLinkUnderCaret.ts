import { Editor, getMarkRange } from '@tiptap/core';
import { EditorState } from '@tiptap/pm/state';
import { PopoverAnchor } from '../../components/Popover';

export type LinkState = { href: string | null; anchor: PopoverAnchor | null; from: number };

const EMPTY_LINK_STATE: LinkState = { href: null, anchor: null, from: 0 };

export const linkUnderCaret = (state: EditorState) => {
  const { selection } = state;
  const linkType = state.schema.marks.link;

  if (!selection.empty || !linkType) return null;

  const range = getMarkRange(selection.$from, linkType);

  if (!range) return null;

  const mark = state.doc.nodeAt(range.from)?.marks.find((m) => m.type === linkType);
  const href: string | null = mark?.attrs.href ?? null;

  return href ? { ...range, href } : null;
};

export const detectLinkUnderCaret = ({ editor }: { editor: Editor }): LinkState => {
  const { state, view } = editor;
  const link = linkUnderCaret(state);

  if (!link) return EMPTY_LINK_STATE;

  const { href, from } = link;
  const { node } = view.domAtPos(from + 1);
  const el = (node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as HTMLElement))?.closest('a');

  if (el && view.dom.contains(el)) {
    return { href, anchor: el, from };
  }

  const pos = state.selection.from;
  return {
    href,
    anchor: {
      contextElement: view.dom,
      getBoundingClientRect: () => {
        const c = view.coordsAtPos(pos);

        return new DOMRect(c.left, c.top, 0, c.bottom - c.top);
      },
    },
    from,
  };
};
