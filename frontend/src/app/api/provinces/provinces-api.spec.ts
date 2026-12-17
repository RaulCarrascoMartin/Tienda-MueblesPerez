import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Province } from '../generated/model/models';
import { ProvincesApi } from './provinces-api';

describe('ProvincesApi', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  function requestProvinces() {
    const api = TestBed.inject(ProvincesApi);
    const provinces = TestBed.runInInjectionContext(() => api.getProvinces());
    TestBed.tick();
    const request = httpTesting.expectOne({ method: 'GET', url: '/api/provinces' });
    return { provinces, request };
  }

  it('gets the provinces', async () => {
    const data: Province[] = [{ code: '46', name: 'Valencia/València', communityCode: '10' }];
    const { provinces, request } = requestProvinces();
    expect(provinces.isLoading()).toBe(true);

    request.flush(data);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(provinces.status()).toBe('resolved');
    expect(provinces.value()).toEqual(data);
  });

  it('ends in error when the request fails', async () => {
    const { provinces, request } = requestProvinces();

    request.flush(null, { status: 500, statusText: 'Internal Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(provinces.status()).toBe('error');
    expect(provinces.error()).toMatchObject({ status: 500 });
  });
});
