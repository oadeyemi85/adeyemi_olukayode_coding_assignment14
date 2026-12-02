import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Footer from './Footer';
import { FooterProps } from './Footer.types';

export default {
  title: 'Components/Footer',
  component: Footer,
  argTypes: {
    text: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const Template: StoryFn<FooterProps> = (args) => <Footer {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ text: '© 2026 Olukayode Adeyemi' },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ text: '© 2026 Olukayode Adeyemi' },
  disabled: true,
};
