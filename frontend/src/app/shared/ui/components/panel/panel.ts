import { Component, contentChild } from '@angular/core';
import { PanelFooter, PanelTop } from './panel-areas';

@Component({
  selector: 'mp-panel',
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
})
export class Panel {
  protected readonly top = contentChild(PanelTop);
  protected readonly footer = contentChild(PanelFooter);
}
