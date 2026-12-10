import React from 'react';
import { Content, EditorContent, useEditor } from '@tiptap/react';
import styles from './RTEEditor.module.scss';
import { RTEContext } from './types';
import { getExtensions } from './getExtensions';
import { useMessages } from '../messages';
import { LinkEditPopover } from './widgets/LinkEditPopover';
import BubbleMenu from './widgets/BubbleMenu/BubbleMenu';

interface RTEEditorProps {
  content?: Content;
  context?: RTEContext;
}

const RTEEditor: React.FC<RTEEditorProps> = ({ context = 'page', content }) => {
  const messages = useMessages();

  const editor = useEditor({
    editable: true,
    content,
    editorProps: {
      attributes: {
        class: styles['vr-doc'],
        'data-doc-context': context,
        style: `--_ph-list: ${JSON.stringify(messages.listPlaceholder)}; --_ph-quote: ${JSON.stringify(messages.quotePlaceholder)}; --_ph-todo: ${JSON.stringify(messages.todoPlaceholder)}`,
      },
    },
    extensions: getExtensions(context, messages),
  });

  return (
    <>
      <EditorContent editor={editor} />

      <LinkEditPopover editor={editor} />

      <BubbleMenu editor={editor} context={context} />
    </>
  );
};

export default RTEEditor;
