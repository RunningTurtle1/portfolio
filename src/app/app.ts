import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackToTop } from './shared/back-to-top';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BackToTop],
  template: `<router-outlet /><app-back-to-top />`,
})
export class App {}
