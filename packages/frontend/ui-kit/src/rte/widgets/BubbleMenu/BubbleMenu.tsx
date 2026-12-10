import React, { useRef } from 'react';
import { BubbleMenu as TiptapBubbleMenu } from '@tiptap/react/menus';
import { Editor, useEditorState } from '@tiptap/react';
import { Button, IconButton } from '../../../components/Button';
import {
  Bold,
  ChevronDown,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link,
  List,
  ListOrdered,
  ListTodo,
  LucideStrikethrough,
  SquareCode,
  TextQuote,
  Type,
} from 'lucide-react';
import { useMessages } from '../../../messages';
import { RTEContext } from '../../types';
import { Menu, MenuItem } from '../../../components/Menu';

export interface BubbleMenuProps {
  editor: Editor;
  context: RTEContext;
}

const BubbleMenu: React.FC<BubbleMenuProps> = ({ editor, context }) => {
  const messages = useMessages();

  const bubbleMenuRef = useRef<HTMLDivElement | null>(null);

  const selectionParams = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e.state.selection.empty
        ? {}
        : {
            isBold: e.isActive('bald'),
            isItalic: e.isActive('italic'),
            isStrike: e.isActive('strike'),
            isCode: e.isActive('code'),
          },
    equalityFn: (a, b) =>
      a.isBold === b?.isBold && a.isCode === b?.isCode && a.isItalic === b?.isItalic && a.isStrike === b?.isStrike,
  });

  const menuItems: MenuItem[] = [
    {
      type: 'action',
      id: 'text',
      label: messages.bubbleMenuTurnIntoText,
      icon: <Type />,
    },
    ...(context === 'page'
      ? ([
          {
            type: 'action',
            id: 'heading1',
            label: messages.bubbleMenuTurnIntoHeading1,
            icon: <Heading1 />,
          },
        ] as MenuItem[])
      : []),
    ...(context !== 'comment'
      ? ([
          {
            type: 'action',
            id: 'heading2',
            label: messages.bubbleMenuTurnIntoHeading2,
            icon: <Heading2 />,
          },
          {
            type: 'action',
            id: 'heading3',
            label: messages.bubbleMenuTurnIntoHeading3,
            icon: <Heading3 />,
          },
        ] as MenuItem[])
      : []),
    {
      type: 'action',
      id: 'bulleted_list',
      label: messages.bubbleMenuTurnIntoBulletedList,
      icon: <List />,
    },
    {
      type: 'action',
      id: 'numbered_list',
      label: messages.bubbleMenuTurnIntoNumberedList,
      icon: <ListOrdered />,
    },
    {
      type: 'action',
      id: 'task_list',
      label: messages.bubbleMenuTurnIntoTaskList,
      icon: <ListTodo />,
    },
    {
      type: 'action',
      id: 'quote',
      label: messages.bubbleMenuTurnIntoQuote,
      icon: <TextQuote />,
    },
    {
      type: 'action',
      id: 'code_block',
      label: messages.bubbleMenuTurnIntoCodeBlock,
      icon: <SquareCode />,
    },
  ];

  return (
    <TiptapBubbleMenu ref={bubbleMenuRef} editor={editor} style={{ display: 'flex' }}>
      <Menu
        items={menuItems}
        container={() => bubbleMenuRef.current}
        trigger={<Button icon={<ChevronDown />}>{messages.bubbleMenuTurnIntoTooltip}</Button>}
      />

      <IconButton
        icon={<Bold />}
        label={messages.bubbleMenuBold}
        onClick={() => editor.chain().focus().toggleBold().setTextSelection(editor.state.selection).run()}
        pressed={selectionParams.isBold}
      />

      <IconButton
        icon={<Italic />}
        label={messages.bubbleMenuItalic}
        onClick={() => editor.chain().focus().toggleItalic().setTextSelection(editor.state.selection).run()}
        pressed={selectionParams.isItalic}
      />

      {context !== 'comment' && (
        <IconButton
          icon={<LucideStrikethrough />}
          label={messages.bubbleMenuStrike}
          onClick={() => editor.chain().focus().toggleStrike().setTextSelection(editor.state.selection).run()}
          pressed={selectionParams.isStrike}
        />
      )}

      <IconButton
        icon={<Code />}
        label={messages.bubbleMenuCode}
        onClick={() => editor.chain().focus().toggleCode().setTextSelection(editor.state.selection).run()}
        pressed={selectionParams.isCode}
      />

      <IconButton icon={<Link />} label={messages.bubbleMenuLink} />
    </TiptapBubbleMenu>
  );
};

export default BubbleMenu;
