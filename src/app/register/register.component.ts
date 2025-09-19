import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  submitted = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], 
      password: ['', [Validators.required, Validators.minLength(6)]],
      transactionPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      this.message = 'Please fill all required fields correctly!';
      return;
    }

    const registerData = this.registerForm.value;

    console.log('Register Payload:', registerData); 

    this.authService.register(registerData).subscribe({
      next: (response) => {
        this.message = 'Registration successful 🎉';
        alert('Registered successfully! Please login now.');

        
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration Error:', err);
        this.message = 'Registration failed ❌';
      }
    });
  }
}
