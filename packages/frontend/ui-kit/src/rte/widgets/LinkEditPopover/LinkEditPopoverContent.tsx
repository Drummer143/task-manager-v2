import { useRef, useState } from 'react';
import { Editor } from '@tiptap/core';
import { Text } from '../../../components/Text';
import { Button, IconButton } from '../../../components/Button';
import { ExternalLink, PenLine, Unlink } from 'lucide-react';
import { Input } from '../../../components/Input';
import styles from './LinkEditPopover.module.scss';
import { displayHref, normalizeHref } from '../../utils/normalizeHref';
import { useMessages } from '../../../messages';

interface LinkEditPopoverContentProps {
  href: string;
  editor: Editor;
}

export const LinkEditPopoverContent: React.FC<LinkEditPopoverContentProps> = ({ href, editor }) => {
  const messages = useMessages();
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(href);

  const savedSelection = useRef<{ from: number; to: number } | null>(null);

  const isValidUrl = normalizeHref(inputValue) !== null;

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsEditing(false);

    if (!savedSelection.current) return;

    const normalizedHref = normalizeHref(inputValue);

    if (!normalizedHref) return;

    editor
      .chain()
      .focus()
      .setTextSelection(savedSelection.current)
      .extendMarkRange('link')
      .setLink({ href: normalizedHref })
      .setTextSelection(savedSelection.current)
      .run();
  };

  const handleStartEdit = () => {
    setIsEditing(true);

    savedSelection.current = {
      from: editor.state.selection.from,
      to: editor.state.selection.to,
    };
  };

  if (isEditing) {
    return (
      <form className={styles.popoverContent} onSubmit={handleSubmit}>
        <div className={styles.grow}>
          <Input
            autoFocus
            type="text"
            aria-label={messages.linkAddress}
            placeholder={messages.linkAddressPlaceholder}
            value={inputValue}
            onValueChange={setInputValue}
            error={isValidUrl ? undefined : messages.linkNotAllowed}
          />
        </div>

        <Button disabled={!isValidUrl} type="submit" variant="primary" keys="Enter">
          {messages.linkApply}
        </Button>
      </form>
    );
  }

  return (
    <div className={styles.popoverContent}>
      <Text tone="accent" truncate className={styles.grow}>
        {displayHref(href)}
      </Text>

      <IconButton
        icon={<ExternalLink />}
        label={messages.linkOpen}
        onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
      />

      <IconButton icon={<PenLine />} label={messages.linkEdit} onClick={handleStartEdit} />

      <IconButton
        icon={<Unlink />}
        label={messages.linkRemove}
        onClick={() =>
          editor
            .chain()
            .focus()
            .extendMarkRange('link')
            .unsetLink()
            .setTextSelection({
              from: editor.view.state.selection.from,
              to: editor.view.state.selection.from,
            })
            .run()
        }
      />
    </div>
  );
};
