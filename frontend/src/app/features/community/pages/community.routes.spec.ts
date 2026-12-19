import { COMMUNITY_ROUTES } from './community.routes';

describe('COMMUNITY_ROUTES', () => {
  it('only declares the list, because the dialogs open without a route', () => {
    const paths = COMMUNITY_ROUTES.map((route) => route.path);

    expect(paths).toEqual(['']);
  });
});
