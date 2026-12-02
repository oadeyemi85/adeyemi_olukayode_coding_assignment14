import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavBar from './NavBar';
import { NavBarProps } from './NavBar.types';

export default {
  title: 'Components/NavBar',
  component: NavBar,
  argTypes: {
    brand: { control: 'text' },
    activeHref: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Skills', href: '/skills' },
  { label: 'Resources', href: '/resources' },
];

const Template: StoryFn<NavBarProps> = (args) => <NavBar {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ brand: 'Olukayode Adeyemi', activeHref: '/work', links: navLinks },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ brand: 'Olukayode Adeyemi', activeHref: '/work', links: navLinks },
  disabled: true,
};
