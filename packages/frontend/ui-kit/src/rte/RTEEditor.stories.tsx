import { Meta, StoryObj } from '@storybook/react';
import RTEEditor from './RTEEditor';
import { KitRoot } from '../components/KitRoot';

const meta: Meta<typeof RTEEditor> = {
  title: 'RTE/RTEEditor',
  component: RTEEditor,
  decorators: [
    (Story) => (
      <KitRoot>
        <Story />
      </KitRoot>
    ),
  ],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof RTEEditor>;

export const Default: Story = {
  parameters: { layout: 'fullscreen' },
};

const link = (text: string, href: string) => ({ type: 'text', text, marks: [{ type: 'link', attrs: { href } }] });

/** RTE 2 §07: the caret in a link opens its card — the address, Open, Edit, Remove. */
export const Links: Story = {
  args: {
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Read ' },
            link('the release notes', 'https://verso.app/releases/2026-10'),
            { type: 'text', text: ' before the review, or write to ' },
            link('the team', 'mailto:team@verso.app'),
            { type: 'text', text: '.' },
          ],
        },
        {
          type: 'paragraph',
          content: [
            link(
              'https://verso.app/releases/2026-10/notes-with-a-long-address',
              'https://verso.app/releases/2026-10/notes-with-a-long-address',
            ),
          ],
        },
      ],
    },
  },
};
