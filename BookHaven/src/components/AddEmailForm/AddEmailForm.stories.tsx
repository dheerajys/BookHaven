/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import { Meta } from '@storybook/react';
import AddEmailForm from './AddEmailForm';

export default {
  title: 'Components/AddEmailForm',
  component: AddEmailForm,
  decorators: [(Story) => <Story />],
} as Meta;

export const Default = () => <AddEmailForm />;
