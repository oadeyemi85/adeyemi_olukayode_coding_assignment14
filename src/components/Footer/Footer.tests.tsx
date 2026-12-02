import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer Component', () => {
  test('should be visible', () => {
    render(<Footer text="2026 Portfolio" />);
    expect(screen.getByText('2026 Portfolio')).toBeVisible();
  });

  test('should change background color when disabled state is active', () => {
    render(<Footer text="2026 Portfolio" disabled backgroundColor="#0f172a" />);
    const footer = screen.getByTestId('footer');
    expect(footer).toHaveStyle('background-color: #cccccc');
    expect(footer).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<Footer text="2026 Portfolio" backgroundColor="#0f172a" />);
    const footer = screen.getByTestId('footer');
    expect(footer).toHaveStyle('background-color: #0f172a');
    expect(footer).not.toHaveStyle('cursor: not-allowed');
  });
});
