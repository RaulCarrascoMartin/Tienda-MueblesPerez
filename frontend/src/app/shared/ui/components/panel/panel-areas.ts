import { Directive } from '@angular/core';

// Zonas de mp-panel: marcan qué contenido va arriba y cuál al pie.
@Directive({ selector: 'mp-panel-top' })
export class PanelTop {}

@Directive({ selector: 'mp-panel-footer' })
export class PanelFooter {}
