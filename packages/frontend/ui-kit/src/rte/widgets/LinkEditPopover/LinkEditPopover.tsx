import { Editor, useEditorState } from '@tiptap/react';
import { useState } from 'react';
import { Popover } from '../../../components/Popover';
import { detectLinkUnderCaret, LinkState } from '../../utils/detectLinkUnderCaret';
import { LinkEditPopoverContent } from './LinkEditPopoverContent';
import { useMessages } from '../../../messages';

interface LinkEditPopoverProps {
  editor: Editor;
}

export const LinkEditPopover: React.FC<LinkEditPopoverProps> = ({ editor }) => {
  const messages = useMessages();
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  const { anchor, href, from } = useEditorState<LinkState>({
    editor,
    selector: detectLinkUnderCaret,
    equalityFn: (a, b) => a?.href === b?.href && a?.from === b?.from,
  });

  const key = href ? `${from}:${href}` : null;

  if (!key && dismissedKey) {
    setDismissedKey(null);
  }

  return (
    <Popover
      aria-label={messages.linkCard}
      width="wide"
      anchor={() => anchor}
      keepOpenWithin={() => editor.view.dom}
      autoFocus={false}
      open={!!key && key !== dismissedKey}
      onOpenChange={(open) => {
        if (!open) {
          setDismissedKey(key);
        }
      }}
    >
      {href && <LinkEditPopoverContent key={`${href}-${from}`} href={href} editor={editor} />}
    </Popover>
  );
};
