import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InternetConnectionStatusComponent, LoaderBarComponent } from '@abp/ng.theme.shared';
import { DynamicLayoutComponent } from '@abp/ng.core';

@Component({
  selector: 'app-root',
  template: `
    <abp-loader-bar />
      <router-outlet></router-outlet> 
  `,
  imports: [LoaderBarComponent, DynamicLayoutComponent, InternetConnectionStatusComponent, RouterOutlet],
})
export class AppComponent {}
