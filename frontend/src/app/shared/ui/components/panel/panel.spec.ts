import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Panel } from './panel';
import { PanelFooter, PanelTop } from './panel-areas';

@Component({
  imports: [Panel, PanelTop, PanelFooter],
  template: `
    <mp-panel>
      <mp-panel-top>Arriba</mp-panel-top>
      <p>Contenido</p>
      @if (hasFooter()) {
        <mp-panel-footer>Pie</mp-panel-footer>
      }
    </mp-panel>
  `,
})
class PanelHost {
  readonly hasFooter = signal(true);
}

describe('Panel', () => {
  it('puts each area in its place', async () => {
    const fixture = TestBed.createComponent(PanelHost);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-panel__top')?.textContent).toBe('Arriba');
    expect(host.querySelector('.c-panel__content')?.textContent).toBe('Contenido');
    expect(host.querySelector('.c-panel__footer')?.textContent).toBe('Pie');
  });

  it('has no footer when there is nothing to put in it', async () => {
    const fixture = TestBed.createComponent(PanelHost);
    fixture.componentInstance.hasFooter.set(false);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.c-panel__footer')).toBeNull();
  });
});
