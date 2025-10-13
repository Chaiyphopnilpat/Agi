import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home component', () => {
  it('renders the main heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: /ระบบ POS ครบวงจร/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders all feature cards', () => {
    render(<Home />);
    const featureCards = screen.getAllByRole('link');
    expect(featureCards).toHaveLength(6);
  });

  it('renders the quick stats section', () => {
    render(<Home />);
    const statsHeading = screen.getByRole('heading', { name: /สถิติวันนี้/i });
    expect(statsHeading).toBeInTheDocument();

    const ordersStat = screen.getByText('156');
    expect(ordersStat).toBeInTheDocument();

    const salesStat = screen.getByText('฿45,600');
    expect(salesStat).toBeInTheDocument();

    const profitStat = screen.getByText('฿18,240');
    expect(profitStat).toBeInTheDocument();
  });
});
