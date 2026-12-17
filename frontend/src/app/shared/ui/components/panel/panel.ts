import { Component, contentChild } from '@angular/core';
import { PanelFooter, PanelTop } from './panel-areas';

// Panel de un listado: <mp-panel-top> arriba, el contenido y <mp-panel-footer> al pie.
// Cada zona y su línea solo salen si la página la pone.
@Component({
  selector: 'mp-panel',
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
})
export class Panel {
  protected readonly top = contentChild(PanelTop);
  protected readonly footer = contentChild(PanelFooter);
}
