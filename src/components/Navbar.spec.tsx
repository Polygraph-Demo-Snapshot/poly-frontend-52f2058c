import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { getTitle } from '../lib/data-access-title';

vi.mock('../lib/data-access-title', () => ({
  getTitle: vi.fn(),
}));

const getTitleMock = vi.mocked(getTitle);

describe('Navbar', () => {
  beforeEach(() => {
    getTitleMock.mockReset();
  });

  it('renders the promo banner', () => {
    getTitleMock.mockResolvedValue('PolyShopping');

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const banner = screen.getByTestId('promo-banner');
    expect(banner.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Free shipping on all orders over $50! Shop now and save.'
    );
  });

  it('renders the title fetched from the backend', async () => {
    getTitleMock.mockResolvedValue('Title From API');

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByTestId('navbar-title').textContent).toBe(
        'Title From API'
      )
    );
    expect(document.title).toBe('Title From API');
  });

  it('falls back to the default title when the fetch fails', async () => {
    getTitleMock.mockRejectedValue(new Error('Failed to fetch title'));

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    await waitFor(() => expect(getTitleMock).toHaveBeenCalled());
    expect(screen.getByTestId('navbar-title').textContent).toBe('PolyShopping');
  });
});
