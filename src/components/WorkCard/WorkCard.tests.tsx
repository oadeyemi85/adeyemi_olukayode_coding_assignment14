import React from 'react';
import { render, screen } from '@testing-library/react';
import WorkCard from './WorkCard';

describe('WorkCard Component', () => {
  test('should be visible', () => {
    render(
      <WorkCard
        title="UI Garden"
        description="Component library"
        link="https://example.com"
        techList={['React', 'Storybook']}
      />
    );
    expect(screen.getByRole('heading', { name: 'UI Garden' })).toBeVisible();
    expect(screen.getByText('Storybook')).toBeVisible();
    expect(screen.getByRole('link', { name: 'View project: UI Garden' })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  });

  test('should change background color when disabled state is active', () => {
    render(<WorkCard title="UI Garden" disabled backgroundColor="#ffffff" />);
    const card = screen.getByTestId('work-card');
    expect(card).toHaveStyle('background-color: #cccccc');
    expect(card).toHaveStyle('cursor: not-allowed');
  });

  test('should keep the chosen background colour and a normal cursor when enabled', () => {
    render(<WorkCard title="UI Garden" backgroundColor="#ffffff" />);
    const card = screen.getByTestId('work-card');
    expect(card).toHaveStyle('background-color: #ffffff');
    expect(card).not.toHaveStyle('cursor: not-allowed');
  });
});
