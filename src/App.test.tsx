import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

describe('Portfolio App', () => {
  test('renders the home page with basic information', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Olukayode Adeyemi' })
    ).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'About me' })).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'oadeyemi85@academic.rrc.ca' })).toHaveAttribute(
      'href',
      'mailto:oadeyemi85@academic.rrc.ca'
    );
  });

  test('navigates between pages from the navigation bar', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(screen.getByRole('region', { name: 'Work' })).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Skills' }));
    expect(screen.getByRole('region', { name: 'Languages and frameworks' })).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Resources' }));
    expect(screen.getByRole('region', { name: 'Resources' })).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Developer Setup' }));
    expect(screen.getByRole('region', { name: 'VS Code setup' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'Terminal setup' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'Preferred editor font' })).toBeVisible();
  });

  test('marks the current page in the navigation', () => {
    renderAt('/skills');
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page');
  });

  test('shows a not found page for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('region', { name: 'Page not found' })).toBeVisible();
  });
});
