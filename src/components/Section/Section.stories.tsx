import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Section from './Section';
import { SectionProps } from './Section.types';

export default {
  title: 'Components/Section',
  component: Section,
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const Template: StoryFn<SectionProps> = (args) => <Section {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ title: 'Skills', subtitle: 'What I work with', children: 'Section content goes here.' },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ title: 'Skills', subtitle: 'What I work with', children: 'Section content goes here.' },
  disabled: true,
};
