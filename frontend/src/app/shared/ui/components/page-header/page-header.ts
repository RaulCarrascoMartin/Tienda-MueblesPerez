import { Component, input } from '@angular/core';

@Component({
  selector: 'mp-page-header',
  imports: [],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
})
export class PageHeader {
  readonly heading = input.required<string>();
}
