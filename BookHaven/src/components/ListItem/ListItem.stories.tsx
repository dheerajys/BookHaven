import React from 'react';
import type { Meta } from '@storybook/react';
import ListItem from './ListItem';

export default {
  title: 'Components/ListItem',
  component: ListItem,
  decorators: [(Story) => <Story />],
} as Meta;

export const Default = {
  args: {
    title: 'Demo item',
    onDelete: () => null,
  },
};
