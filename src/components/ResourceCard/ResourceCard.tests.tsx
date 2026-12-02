import React from 'react';
import { render, screen } from '@testing-library/react';
import ResourceCard from './ResourceCard';

describe('ResourceCard Component', () => {
  test('should be visible', () => {
    render(<ResourceCard title="React Docs" summary="Official docs" link="https://react.dev" />);
    expect(screen.getByRole('heading', { name: /React Docs/ })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Open React Docs' })).toHaveAttribute(
      'href',
      'https://react.dev'
    );
  });

  test('should change background color when disabled state is active', () => {
    render(<ResourceCard title="React Docs" disabled backgroundColor="#ffffff" />);
    const card = screen.getByTestId('resource-card');
    expect(card).toHaveStyle('background-color: #cccccc');
    expect(card).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<ResourceCard title="React Docs" backgroundColor="#ffffff" />);
    const card = screen.getByTestId('resource-card');
    expect(card).toHaveStyle('background-color: #ffffff');
    expect(card).not.toHaveStyle('cursor: not-allowed');
  });
});
