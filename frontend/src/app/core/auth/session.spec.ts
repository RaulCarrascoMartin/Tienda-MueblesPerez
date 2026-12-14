import { Session } from './session';

describe('Session', () => {
  it('starts without a logged-in user', () => {
    const session = new Session();

    expect(session.username()).toBeNull();
  });

  it('stores the username on logIn and clears it on logOut', () => {
    const session = new Session();

    session.logIn('ana');
    expect(session.username()).toBe('ana');

    session.logOut();
    expect(session.username()).toBeNull();
  });
});
