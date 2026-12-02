import React from 'react';
import { render, screen } from '@testing-library/react';
import Tag from './Tag';

describe('Tag Component', () => {
  test('should be visible', () => {
    render(<Tag label="React" />);
    expect(screen.getByText('React')).toBeVisible();
  });

  test('should change background color when disabled state is active', () => {
    render(<Tag label="React" disabled backgroundColor="#e0e7ff" />);
    const tag = screen.getByText('React');
    expect(tag).toHaveStyle('background-color: #cccccc');
    expect(tag).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<Tag label="React" backgroundColor="#e0e7ff" />);
    const tag = screen.getByText('React');
    expect(tag).toHaveStyle('background-color: #e0e7ff');
    expect(tag).not.toHaveStyle('cursor: not-allowed');
  });
});
