import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Tag from './Tag';
import { TagProps } from './Tag.types';

export default {
  title: 'Components/Tag',
  component: Tag,
  argTypes: {
    label: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const Template: StoryFn<TagProps> = (args) => <Tag {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ label: 'React' },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ label: 'React' },
  disabled: true,
};
