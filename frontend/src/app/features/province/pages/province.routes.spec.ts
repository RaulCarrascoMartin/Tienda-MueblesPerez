import { PROVINCE_ROUTES, unsavedChangesGuard } from './province.routes';

describe('PROVINCE_ROUTES', () => {
  it('asks the page whether it can be left', () => {
    const route = null as never;

    expect(unsavedChangesGuard({ canLeave: () => false }, route, route, route)).toBe(false);
  });

  it('declares «nueva» before the code', () => {
    const paths = PROVINCE_ROUTES.map((route) => route.path);

    expect(paths).toEqual(['', 'nueva', ':code', ':code/borrar']);
  });
});
