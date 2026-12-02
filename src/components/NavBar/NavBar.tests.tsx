import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import NavBar from './NavBar';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
];

describe('NavBar Component', () => {
  test('should be visible', () => {
    render(<NavBar brand="Kay" links={links} activeHref="/work" />);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  });

  test('should change background color when disabled state is active', () => {
    render(<NavBar links={links} disabled backgroundColor="#0f172a" />);
    const navbar = screen.getByTestId('navbar');
    expect(navbar).toHaveStyle('background-color: #cccccc');
    expect(navbar).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<NavBar links={links} backgroundColor="#0f172a" />);
    const navbar = screen.getByTestId('navbar');
    expect(navbar).toHaveStyle('background-color: #0f172a');
    expect(navbar).not.toHaveStyle('cursor: not-allowed');
  });

  test('should call onNavigate for internal links but not when disabled', () => {
    const onNavigate = jest.fn();
    const { rerender } = render(<NavBar links={links} onNavigate={onNavigate} />);
    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(onNavigate).toHaveBeenCalledWith('/work', expect.anything());

    onNavigate.mockClear();
    rerender(<NavBar links={links} onNavigate={onNavigate} disabled />);
    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(onNavigate).not.toHaveBeenCalled();
  });
});
