import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, FormGroup, FormBuilder, ReactiveFormsModule} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';

@Component({
    selector: 'app-login',
      standalone: true,
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .p-password input {
            width: 100%;
            padding:1rem;
        }

        :host ::ng-deep .pi-eye{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }

        :host ::ng-deep .pi-eye-slash{
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `],
  imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, CommonModule,ReactiveFormsModule],
})
export class LoginComponent {

    email: string = '';

    checked: boolean = false;
    valCheck: string[] = ['remember'];
    password: string = '';
    loginForm: FormGroup;

    constructor(public layoutService: LayoutService, private fb:FormBuilder) { 
        this.loginForm = this.fb.group({
            username:[''],
            password: [''],
            remember: [false]
        });
    }
    login(){
        const loginData = this.loginForm.value;
        console.log('Login data:', loginData);
        // Here you can add your authentication logic
    }
}