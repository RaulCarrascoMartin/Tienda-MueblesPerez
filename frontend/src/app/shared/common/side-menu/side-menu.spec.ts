import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { SideMenu } from './side-menu';
import { Session } from '../../../core/auth/session';

@Component({ template: '' })
class LoginStub {}

@Component({ template: '' })
class PageStub {}

const TEST_ROUTES = [
  { path: 'provincias', component: PageStub },
  { path: 'provincias/comunidades', component: PageStub },
];

describe('SideMenu', () => {
  const SECTION_TITLES = ['Ventas', 'Catálogo', 'Operaciones', 'Administración'];
  const OPTION_LABELS = [
    'Pedidos',
    'Clientes',
    'Descuentos',
    'Facturas',
    'Muebles',
    'Categorías',
    'Compras',
    'Facturas recibidas',
    'Cuentas',
    'Trabajadores',
    'Provincias',
    'Comunidades autónomas',
  ];

  async function renderMenu(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  function sectionItems(host: HTMLElement): HTMLElement[] {
    return [
      ...host.querySelectorAll<HTMLElement>(
        '.c-side-menu__section [data-testid^="side-menu-item-"]',
      ),
    ];
  }

  function endItems(host: HTMLElement): HTMLElement[] {
    return [
      ...host.querySelectorAll<HTMLElement>(
        '.c-side-menu__list--end [data-testid^="side-menu-item-"]',
      ),
    ];
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'login', component: LoginStub }, ...TEST_ROUTES]),
      ],
    });
  });

  it('shows the four panel sections in order, each linked to its title', async () => {
    const host = await renderMenu();

    const titles = [...host.querySelectorAll<HTMLElement>('.c-side-menu__title')];
    const lists = host.querySelectorAll('mat-nav-list');

    expect(titles.length).toBe(4);
    expect(lists.length).toBe(4);
    expect(titles.map((title) => title.textContent?.trim())).toEqual(SECTION_TITLES);
    titles.forEach((title, index) => {
      expect(lists[index].getAttribute('aria-labelledby')).toBe(title.getAttribute('id'));
    });
  });

  it('lists every panel option in order', async () => {
    const host = await renderMenu();

    expect(sectionItems(host).map((item) => item.textContent?.trim())).toEqual(OPTION_LABELS);
  });

  it('links the screens that exist to their paths', async () => {
    const host = await renderMenu();

    const links = host.querySelectorAll<HTMLAnchorElement>('a[href]');
    expect([...links].map((link) => link.getAttribute('href'))).toEqual([
      '/provincias',
      '/provincias/comunidades',
    ]);
    expect(links[0].getAttribute('data-testid')).toBe('side-menu-item-provincias');
    expect(links[0].textContent?.trim()).toBe('Provincias');
    expect(links[1].getAttribute('data-testid')).toBe('side-menu-item-comunidades-autonomas');
    expect(links[1].textContent?.trim()).toBe('Comunidades autónomas');
  });

  it('disables the options whose screen does not exist yet', async () => {
    const host = await renderMenu();

    const items = sectionItems(host);
    const enabledIds = ['side-menu-item-provincias', 'side-menu-item-comunidades-autonomas'];
    const disabled = items.filter((item) => !enabledIds.includes(item.getAttribute('data-testid')!));

    expect(items.length).toBe(12);
    expect(disabled.length).toBe(10);
    disabled.forEach((item) => {
      expect(item.hasAttribute('href')).toBe(false);
      expect(item.getAttribute('aria-disabled')).toBe('true');
      expect(item.getAttribute('title')).toBe('Próximamente');
    });

    enabledIds.forEach((testId) => {
      const enabled = host.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
      expect(enabled?.getAttribute('aria-disabled')).not.toBe('true');
      expect(enabled?.getAttribute('title')).toBeNull();
    });
  });

  it('keeps provinces active on the communities screen, which never marks itself active', async () => {
    await TestBed.inject(Router).navigateByUrl('/provincias/comunidades');

    const host = await renderMenu();

    const provincias = host.querySelector<HTMLElement>('[data-testid="side-menu-item-provincias"]');
    const comunidades = host.querySelector<HTMLElement>(
      '[data-testid="side-menu-item-comunidades-autonomas"]',
    );
    expect(provincias?.classList.contains('c-side-menu__item--active')).toBe(true);
    expect(comunidades?.classList.contains('c-side-menu__item--active')).toBe(false);
  });

  it('puts the user actions at the end, after the sections', async () => {
    const host = await renderMenu();

    expect(endItems(host).map((item) => item.textContent?.trim())).toEqual(['Mis datos', 'Salir']);
  });

  it('disables mis datos until its screen exists', async () => {
    const host = await renderMenu();

    const myDetails = host.querySelector<HTMLElement>('[data-testid="side-menu-item-mis-datos"]');

    expect(myDetails?.tagName).toBe('BUTTON');
    expect(myDetails?.hasAttribute('href')).toBe(false);
    expect(myDetails?.getAttribute('aria-disabled')).toBe('true');
    expect(myDetails?.getAttribute('title')).toBe('Próximamente');
  });

  it('logs out through the menu option', async () => {
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();

    const session = TestBed.inject(Session);
    session.logIn('Ana García');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const logOutOption = host.querySelector<HTMLButtonElement>(
      '[data-testid="side-menu-item-salir"]',
    );

    expect(logOutOption?.tagName).toBe('BUTTON');
    expect(logOutOption?.getAttribute('aria-disabled')).not.toBe('true');

    logOutOption?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(session.username()).toBeNull();
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('does not show icons', async () => {
    const host = await renderMenu();

    expect(host.querySelector('mat-icon')).toBeNull();
  });
});
