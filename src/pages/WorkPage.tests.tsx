import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorkPage from './WorkPage';
import { work } from '../data/portfolio';

const additionalCoursework = [
  {
    title: 'Intro to Rails: Trail Finder',
    href: 'https://github.com/oadeyemi85/Intro-to-Rails-Project',
  },
  {
    title: 'Prairie Peak Outfitters Online Store',
    href: 'https://github.com/oadeyemi85/Prairie-Peak-Outfitters-Online-Store',
  },
  {
    title: 'Simple Store: Product Catalogue',
    href: 'https://github.com/oadeyemi85/simple_store',
  },
  {
    title: 'Simple CRM: Customer Directory',
    href: 'https://github.com/oadeyemi85/simple-crm',
  },
  {
    title: 'MovieHub: Movie Review CMS',
    href: 'https://github.com/oadeyemi85/moviehub_milestone2',
  },
  {
    title: 'A Dollar a Day: Charity Website',
    href: 'https://github.com/oadeyemi85/adollaraday.com',
  },
];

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
    expect(
      screen.getByRole('heading', { name: 'Assignment 11: Dockerized React App' })
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Assignment 12: UI Garden Component Library' })
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Assignment 13: Build Checks and CI/CD' })
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Assignment 14: This Portfolio Site' })
    ).toBeVisible();
    expect(
      screen.getByRole('link', { name: /Assignment 11: Dockerized React App/ })
    ).toHaveAttribute(
      'href',
      'https://github.com/oadeyemi85/adeyemi_olukayode_coding_assignment11'
    );
    additionalCoursework.forEach(({ title, href }) => {
      expect(screen.getByRole('heading', { name: title })).toBeVisible();
      expect(screen.getByRole('link', { name: `View on GitHub: ${title}` })).toHaveAttribute(
        'href',
        href
      );
    });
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
