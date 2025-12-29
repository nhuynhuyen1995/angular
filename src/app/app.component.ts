import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InternetConnectionStatusComponent, LoaderBarComponent } from '@abp/ng.theme.shared';
import { DynamicLayoutComponent } from '@abp/ng.core';
import { PrimeNGConfig } from 'primeng/api';

@Component({
  selector: 'app-root',
  template: `
      <router-outlet></router-outlet> 
  `,
  imports: [LoaderBarComponent, DynamicLayoutComponent, InternetConnectionStatusComponent, RouterOutlet],
})
export class AppComponent {
menuMode = 'static';
constructor(private primengCongig: PrimeNGConfig){}
ngOnInit() {
    this.primengCongig.ripple = true;
    document.documentElement.style.fontSize = '14px';
  }

}
