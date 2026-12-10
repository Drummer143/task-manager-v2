import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import styles from '../../RTEEditor.module.scss';
import { linkUnderCaret } from '../../utils/detectLinkUnderCaret';

/** The link the caret stands in is marked as active — the one the link card speaks of. */
export const LinkPopover = Extension.create({
  name: 'linkPopover',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('linkPopover'),
        props: {
          decorations: (state) => {
            const link = linkUnderCaret(state);

            return link
              ? DecorationSet.create(state.doc, [
                  Decoration.inline(link.from, link.to, { class: styles['link-popover'] }),
                ])
              : DecorationSet.empty;
          },
        },
      }),
    ];
  },
});
