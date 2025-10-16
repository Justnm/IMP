import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { setupServer } from 'msw/node';
import { rest } from 'msw';
import { store } from '../src/providers/store';
import { ImportListPage } from '../src/pages/ImportListPage';
import { importsApi } from '../src/services/imports';

const server = setupServer(
  rest.get('/api/v1/imports', (_req, res, ctx) =>
    res(
      ctx.json({
        data: [
          { id: 1, status: 'prospect', incoterm: 'FOB', port_depart: 'FR', port_arrivee: 'CA' },
        ],
        meta: { current_page: 1, last_page: 1, per_page: 15, total: 1 },
      }),
    ),
  ),
);

describe('ImportListPage', () => {
  beforeAll(() => server.listen());
  afterEach(() => {
    server.resetHandlers();
    store.dispatch(importsApi.util.resetApiState());
  });
  afterAll(() => server.close());

  it('affiche les imports', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <ImportListPage />
        </MemoryRouter>
      </Provider>,
    );

    expect(await screen.findByText('prospect')).toBeInTheDocument();
  });
});
