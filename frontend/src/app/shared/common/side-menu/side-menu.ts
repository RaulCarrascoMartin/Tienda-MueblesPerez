import { Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../../core/auth/session';

interface SideMenuOption {
  label: string;
  testId: string;
  // Only options with an existing screen have a path; the rest render disabled.
  path?: string;
  // Screens inside another entry's area (the communities live inside the provinces
  // screen): they navigate but never take the active state, so that entry keeps it
  // (the communities mockup shows provinces active there).
  neverActive?: boolean;
  // Options that run an action instead of navigating (only log out for now).
  action?: 'logOut';
}

interface SideMenuSection {
  id: string;
  title: string;
  titleId: string;
  options: SideMenuOption[];
}

const SIDE_MENU_SECTIONS: SideMenuSection[] = [
  {
    id: 'ventas',
    title: 'Ventas',
    titleId: 'side-menu-title-ventas',
    options: [
      { label: 'Pedidos', testId: 'side-menu-item-pedidos' },
      { label: 'Clientes', testId: 'side-menu-item-clientes' },
      { label: 'Descuentos', testId: 'side-menu-item-descuentos' },
      { label: 'Facturas', testId: 'side-menu-item-facturas' },
    ],
  },
  {
    id: 'catalogo',
    title: 'Catálogo',
    titleId: 'side-menu-title-catalogo',
    options: [
      { label: 'Muebles', testId: 'side-menu-item-muebles' },
      { label: 'Categorías', testId: 'side-menu-item-categorias' },
    ],
  },
  {
    id: 'operaciones',
    title: 'Operaciones',
    titleId: 'side-menu-title-operaciones',
    options: [
      { label: 'Compras', testId: 'side-menu-item-compras' },
      { label: 'Facturas recibidas', testId: 'side-menu-item-facturas-recibidas' },
      { label: 'Cuentas', testId: 'side-menu-item-cuentas' },
    ],
  },
  {
    id: 'administracion',
    title: 'Administración',
    titleId: 'side-menu-title-administracion',
    options: [
      { label: 'Trabajadores', testId: 'side-menu-item-trabajadores' },
      { label: 'Provincias', testId: 'side-menu-item-provincias', path: '/provincias' },
      {
        label: 'Comunidades autónomas',
        testId: 'side-menu-item-comunidades-autonomas',
        path: '/provincias/comunidades',
        neverActive: true,
      },
    ],
  },
];

// User actions at the end of the menu, after a separator, like the panel
// mockup (docs/panel-provincias.html): they are not part of the four sections.
const SIDE_MENU_END_OPTIONS: SideMenuOption[] = [
  { label: 'Mis datos', testId: 'side-menu-item-mis-datos' },
  { label: 'Salir', testId: 'side-menu-item-salir', action: 'logOut' },
];

@Component({
  selector: 'mp-side-menu',
  imports: [MatListModule, RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
})
export class SideMenu {
  protected readonly session = inject(Session);

  readonly sections: readonly SideMenuSection[] = SIDE_MENU_SECTIONS;
  readonly endOptions: readonly SideMenuOption[] = SIDE_MENU_END_OPTIONS;
}
