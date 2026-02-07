import preview from '../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Example/Button',
  component: Button,
});

export const Primary = meta.story({
  args: {
    label: 'Button',
  },
});

// Top-level await causes error
await new Promise((resolve) => resolve());
