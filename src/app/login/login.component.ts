import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FooterComponent } from '../footer/footer.component';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FooterComponent, NgIf,ReactiveFormsModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  showError: boolean = false;
  message: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    const validEmail = 'example@example.com'; // Replace with your valid email
    const validPassword = 'password'; // Replace with your valid password

    if (this.loginForm.valid) {
      const formValue = this.loginForm.value;
      if (formValue.email === validEmail && formValue.password === validPassword) {
        console.log('Login successful');
        this.router.navigate(['/home']);
      } else {
        this.message = 'Invalid email or password. Please try again.';
      }
    } else {
      this.showError = true;
      this.markFormGroupTouched(this.loginForm);
      console.log('Login Form not valid');
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
    });
  }
}