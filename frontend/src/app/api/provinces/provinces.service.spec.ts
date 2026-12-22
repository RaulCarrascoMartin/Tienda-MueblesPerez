import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Province } from '../generated/model/models';
import { ProvincesService } from './provinces.service';

describe('ProvincesService', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  function requestProvinces() {
    const service = TestBed.inject(ProvincesService);
    const provinces = TestBed.runInInjectionContext(() => service.getProvinces());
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

  it('gets one province by its code', () => {
    const service = TestBed.inject(ProvincesService);
    TestBed.runInInjectionContext(() => service.getProvince(signal('46')));
    TestBed.tick();

    httpTesting.expectOne({ method: 'GET', url: '/api/provinces/46' });
  });

  it('creates, updates and deletes a province', () => {
    const service = TestBed.inject(ProvincesService);
    const province: Province = { code: '99', name: 'Prueba', communityCode: '10' };

    service.createProvince(province).subscribe();
    const create = httpTesting.expectOne({ method: 'POST', url: '/api/provinces' });
    expect(create.request.body).toEqual(province);

    service.updateProvince('99', { name: 'Otra', communityCode: '10' }).subscribe();
    const update = httpTesting.expectOne({ method: 'PUT', url: '/api/provinces/99' });
    expect(update.request.body).toEqual({ name: 'Otra', communityCode: '10' });

    service.deleteProvince('99').subscribe();
    httpTesting.expectOne({ method: 'DELETE', url: '/api/provinces/99' });
  });
});
