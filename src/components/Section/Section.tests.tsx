import React from 'react';
import { render, screen } from '@testing-library/react';
import Section from './Section';

describe('Section Component', () => {
  test('should be visible', () => {
    render(<Section title="Skills">Content</Section>);
    expect(screen.getByRole('region', { name: 'Skills' })).toBeVisible();
  });

  test('should change background color when disabled state is active', () => {
    render(<Section title="Skills" disabled backgroundColor="#ffffff" />);
    const section = screen.getByTestId('section');
    expect(section).toHaveStyle('background-color: #cccccc');
    expect(section).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<Section title="Skills" backgroundColor="#ffffff" />);
    const section = screen.getByTestId('section');
    expect(section).toHaveStyle('background-color: #ffffff');
    expect(section).not.toHaveStyle('cursor: not-allowed');
  });
});
