import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { placeholderImage } from '../../placeholder';
import WorkCard from './WorkCard';
import { WorkCardProps } from './WorkCard.types';

export default {
  title: 'Components/WorkCard',
  component: WorkCard,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    imageUrl: { control: 'text' },
    link: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const base = {
  title: 'UI Garden',
  description: 'A reusable React component library documented with Storybook.',
  imageUrl: placeholderImage,
  link: 'https://github.com/',
  techList: ['React', 'TypeScript', 'Storybook'],
};

const Template: StoryFn<WorkCardProps> = (args) => <WorkCard {...args} />;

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
