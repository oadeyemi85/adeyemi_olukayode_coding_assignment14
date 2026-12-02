import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ResourcesPage from './ResourcesPage';
import { resources } from '../data/portfolio';

describe('ResourcesPage', () => {
  test('shows every resource by default', () => {
    render(<ResourcesPage />);
    expect(screen.getAllByTestId('resource-card')).toHaveLength(resources.length);
  });

  test('filters resources by category with the radio buttons', () => {
    render(<ResourcesPage />);
    fireEvent.click(screen.getByRole('radio', { name: 'Tooling' }));
    const tooling = resources.filter((item) => item.category === 'Tooling').length;
    expect(screen.getAllByTestId('resource-card')).toHaveLength(tooling);
  });
});
