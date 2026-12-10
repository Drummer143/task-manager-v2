import { createContext, useContext } from 'react';

/**
 * Every string the kit itself shows or speaks. English defaults; the app
 * passes its own (a translation) to `KitRoot messages={…}` — no string is
 * hardcoded in a component.
 */
export interface KitMessages {
  /** Inline cell: repeat a failed save. */
  retry: string;
  /** Inline cell: open the conflict resolution. */
  resolveConflict: string;
  /** Spoken state of an inline cell, after its value. */
  cellSaving: string;
  cellNotSaved: string;
  cellConflict: string;
  /** Tag: the × button; the tag's own text describes what is removed. */
  removeTag: string;
  /** Empty avatar that assigns someone on click. */
  assign: string;
  /** After a failed async menu item: how to try again. */
  menuRetryHint: string;
  /** A long choice's filter field (workspaces), and what it says when nothing matches. */
  menuFilter: string;
  menuFilterEmpty: string;
  /** Command palette: its name, the field, the empty result, the footer hints. */
  palette: string;
  paletteInput: string;
  palettePlaceholder: string;
  paletteScopedPlaceholder(scope: string): string;
  paletteNothingFound: string;
  paletteCreateGroup: string;
  paletteCancel: string;
  paletteHintMove: string;
  paletteHintRun: string;
  paletteEscClose: string;
  paletteEscClear: string;
  paletteEscBack: string;
  /** Screen states: a skeleton's name, refetching over data, what an error did to the data. */
  loading: string;
  refetching: string;
  dataSafe: string;
  dataUnchanged: string;
  copyErrorDetails: string;
  errorDetailsCopied: string;
  /** AppShell landmarks and resizers. */
  shellSidebar: string;
  shellPanel: string;
  resizeSidebar: string;
  resizePanel: string;
  /** The × of a popover, a dialog. */
  close: string;
  /** Tree: an expanded node with nothing inside, a node the user cannot open, children that did not load. */
  treeEmpty: string;
  treeNoAccess: string;
  treeLoadFailed: string;
  /** Tree: a row's actions and the rename field. */
  treeAdd: string;
  treeMore: string;
  treeRename: string;
  /** Said by screen readers after a node is moved (a drop, mod+arrows). */
  treeMoved(label: string): string;
  /** Said by screen readers after a list row is dragged to another place. */
  listMoved(position: number, count: number): string;
  /** Toasts: the buttons, the region readers land in, a notification's "+N more", a failed undo. */
  toastUndo: string;
  toastDismiss: string;
  toastCancel: string;
  toastOpen: string;
  toastRegion: string;
  notifyMore(count: number): string;
  undoFailed(label: string): string;
  /** What readers hear after a link that opens a new tab (its ↗ is decorative). */
  linkOpensNewTab: string;
  /** "+N" of a tag list or an avatar stack: what readers hear. */
  more(count: number): string;

  // RTE placeHolders
  descriptionPlaceholder: string;
  commentPlaceholder: string;
  pagePlaceholder: string;
  heading1Placeholder: string;
  heading2Placeholder: string;
  heading3Placeholder: string;
  todoPlaceholder: string;
  listPlaceholder: string;
  quotePlaceholder: string;

  /** RTE link card (RTE 2 §07): its name for readers, the actions, the address field and its error. */
  linkCard: string;
  linkOpen: string;
  linkEdit: string;
  linkRemove: string;
  linkAddress: string;
  linkAddressPlaceholder: string;
  linkApply: string;
  linkNotAllowed: string;

  bubbleMenuBold: string;
  bubbleMenuItalic: string;
  bubbleMenuStrike: string;
  bubbleMenuCode: string;
  bubbleMenuLink: string;
  bubbleMenuTurnIntoTooltip: string;
  bubbleMenuTurnIntoText: string;
  bubbleMenuTurnIntoHeading1: string;
  bubbleMenuTurnIntoHeading2: string;
  bubbleMenuTurnIntoHeading3: string;
  bubbleMenuTurnIntoBulletedList: string;
  bubbleMenuTurnIntoNumberedList: string;
  bubbleMenuTurnIntoTaskList: string;
  bubbleMenuTurnIntoCodeBlock: string;
  bubbleMenuTurnIntoQuote: string;
}

export const DEFAULT_MESSAGES: KitMessages = {
  retry: 'Retry',
  resolveConflict: 'Conflict · resolve',
  cellSaving: 'saving',
  cellNotSaved: 'not saved',
  cellConflict: 'conflict',
  removeTag: 'Remove',
  assign: 'Assign',
  close: 'Close',
  linkOpensNewTab: '(opens in a new tab)',
  treeEmpty: 'No pages inside',
  treeNoAccess: 'no access',
  treeLoadFailed: 'Couldn’t load',
  treeAdd: 'Add page inside',
  treeMore: 'More',
  treeRename: 'Page name',
  treeMoved: (label) => `Moved “${label}”`,
  listMoved: (position, count) => `Moved to position ${position} of ${count}`,
  toastUndo: 'Undo',
  toastDismiss: 'Dismiss',
  toastCancel: 'Cancel',
  toastOpen: 'Open',
  toastRegion: 'Notifications',
  notifyMore: (count) => `+${count} more in Inbox`,
  undoFailed: (label) => `Couldn’t undo “${label}”`,
  loading: 'Loading',
  refetching: 'Updating',
  dataSafe: 'Your changes are safe.',
  dataUnchanged: 'Nothing was changed.',
  copyErrorDetails: 'Copy error details',
  errorDetailsCopied: 'Copied',
  shellSidebar: 'Sidebar',
  shellPanel: 'Task',
  resizeSidebar: 'Resize sidebar',
  resizePanel: 'Resize panel',
  palette: 'Command palette',
  paletteInput: 'Search commands, pages, tasks, people',
  palettePlaceholder: 'Type a command or search…',
  paletteScopedPlaceholder: (scope) => `Search ${scope.toLowerCase()}…`,
  paletteNothingFound: 'Nothing found',
  paletteCreateGroup: 'Create',
  paletteCancel: 'Cancel',
  paletteHintMove: 'move',
  paletteHintRun: 'run',
  paletteEscClose: 'close',
  paletteEscClear: 'clear',
  paletteEscBack: 'back',
  menuRetryHint: 'Enter to retry',
  menuFilter: 'Filter',
  menuFilterEmpty: 'Nothing found',
  more: (count) => `${count} more`,

  // placeHolder
  pagePlaceholder: 'Start writing, or press / for blocks',
  descriptionPlaceholder: 'Add a description…',
  commentPlaceholder: 'Write a comment…',
  heading1Placeholder: 'Heading 1',
  heading2Placeholder: 'Heading 2',
  heading3Placeholder: 'Heading 3',
  todoPlaceholder: 'To-do',
  listPlaceholder: 'List',
  quotePlaceholder: 'Quote',

  linkCard: 'Link',
  linkOpen: 'Open link',
  linkEdit: 'Edit link',
  linkRemove: 'Remove link',
  linkAddress: 'Link address',
  linkAddressPlaceholder: 'Paste a link or type an address',
  linkApply: 'Apply',
  linkNotAllowed: 'Only http, https and mailto links are allowed',

  bubbleMenuBold: 'Bold',
  bubbleMenuItalic: 'Italic',
  bubbleMenuStrike: 'Strike',
  bubbleMenuCode: 'Code',
  bubbleMenuLink: 'Link',
  bubbleMenuTurnIntoTooltip: 'Turn into',
  bubbleMenuTurnIntoBulletedList: 'Bulleted list',
  bubbleMenuTurnIntoHeading1: 'Heading 1',
  bubbleMenuTurnIntoHeading2: 'Heading 2',
  bubbleMenuTurnIntoHeading3: 'Heading 3',
  bubbleMenuTurnIntoNumberedList: 'Numbered list',
  bubbleMenuTurnIntoQuote: 'Quote',
  bubbleMenuTurnIntoText: 'Text',
  bubbleMenuTurnIntoCodeBlock: 'Code block',
  bubbleMenuTurnIntoTaskList: 'Task list'
};

export const MessagesContext = createContext<KitMessages>(DEFAULT_MESSAGES);

export const useMessages = () => useContext(MessagesContext);
