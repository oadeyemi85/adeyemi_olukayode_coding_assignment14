import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import CodeBlock from './CodeBlock';
import { CodeBlockProps } from './CodeBlock.types';

export default {
  title: 'Components/CodeBlock',
  component: CodeBlock,
  argTypes: {
    title: { control: 'text' },
    code: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta;

const Template: StoryFn<CodeBlockProps> = (args) => <CodeBlock {...args} />;

export const Default = Template.bind({});
Default.args = {
  ...{ title: 'Terminal', code: 'npm install\nnpm run build' },
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...{ title: 'Terminal', code: 'npm install\nnpm run build' },
  disabled: true,
};
