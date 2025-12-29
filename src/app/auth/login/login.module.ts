import { NgModule } from '@angular/core';
import { LoginRoutingModule } from './login-routing.module';
import { LoginComponent } from './login.component';

@NgModule({
    imports: [
        LoginComponent,
        LoginRoutingModule
    ]
})
export class LoginModule { }