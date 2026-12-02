import React from 'react';
import { render, screen } from '@testing-library/react';
import CodeBlock from './CodeBlock';

describe('CodeBlock Component', () => {
  test('should be visible', () => {
    render(<CodeBlock code="npm test" title="Terminal" />);
    expect(screen.getByText('npm test')).toBeVisible();
    expect(screen.getByText('Terminal')).toBeVisible();
  });

  test('should change background color when disabled state is active', () => {
    render(<CodeBlock code="npm test" disabled backgroundColor="#0f172a" />);
    const block = screen.getByTestId('code-block');
    expect(block).toHaveStyle('background-color: #cccccc');
    expect(block).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<CodeBlock code="npm test" backgroundColor="#0f172a" />);
    const block = screen.getByTestId('code-block');
    expect(block).toHaveStyle('background-color: #0f172a');
    expect(block).not.toHaveStyle('cursor: not-allowed');
  });
});
