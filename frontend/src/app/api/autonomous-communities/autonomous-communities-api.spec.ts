import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AutonomousCommunity } from '../generated/model/models';
import { AutonomousCommunitiesApi } from './autonomous-communities-api';

describe('AutonomousCommunitiesApi', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  function requestAutonomousCommunities() {
    const api = TestBed.inject(AutonomousCommunitiesApi);
    const communities = TestBed.runInInjectionContext(() => api.getAutonomousCommunities());
    TestBed.tick();
    const request = httpTesting.expectOne({ method: 'GET', url: '/api/autonomous-communities' });
    return { communities, request };
  }

  it('gets the autonomous communities', async () => {
    const data: AutonomousCommunity[] = [{ code: '10', name: 'Comunitat Valenciana' }];
    const { communities, request } = requestAutonomousCommunities();
    expect(communities.isLoading()).toBe(true);

    request.flush(data);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(communities.status()).toBe('resolved');
    expect(communities.value()).toEqual(data);
  });

  it('ends in error when the request fails', async () => {
    const { communities, request } = requestAutonomousCommunities();

    request.flush(null, { status: 500, statusText: 'Internal Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(communities.status()).toBe('error');
    expect(communities.error()).toMatchObject({ status: 500 });
  });
});
