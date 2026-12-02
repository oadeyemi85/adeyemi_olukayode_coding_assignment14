import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorkPage from './WorkPage';
import { work } from '../data/portfolio';

describe('WorkPage', () => {
  test('lists every project with title, description, image, link and tech list', () => {
    render(
      <MemoryRouter>
        <WorkPage />
      </MemoryRouter>
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(work.length);
    expect(screen.getAllByRole('img').length).toBe(work.length);
    expect(screen.getAllByRole('link', { name: /View on GitHub/ })).toHaveLength(work.length);
  });

  test('filters projects by technology', () => {
    render(
      <MemoryRouter>
        <WorkPage />
      </MemoryRouter>
    );
    fireEvent.change(screen.getByLabelText('Filter by technology'), {
      target: { value: 'Husky' },
    });
    expect(screen.getAllByTestId('work-card')).toHaveLength(1);
    expect(screen.getByText(/using Husky/)).toBeVisible();
  });
});
