import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ResourceCard from './ResourceCard';
import { ResourceCardProps } from './ResourceCard.types';

export default {
  title: 'Components/ResourceCard',
  component: ResourceCard,
  argTypes: {
    title: { control: 'text' },
    icon: { control: 'text' },
    summary: { control: 'text' },
    link: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const base = {
  title: 'React Docs',
  icon: '⚛️',
  summary: 'The official React documentation with guides and a full API reference.',
  link: 'https://react.dev',
};

const Template: StoryFn<ResourceCardProps> = (args) => <ResourceCard {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ ...base },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ ...base },
  disabled: true,
};
