import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
   
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

 
  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    
    if (this.loginForm.invalid) {
      this.message = 'Please fill all required fields!';
      return;
    }

    const credentials = this.loginForm.value;

  
    this.authService.login(credentials).subscribe({
      next: (response: any) => {
        this.message = 'Login successful 🎉';
        console.log('Login Response:', response);

        
        if (response.token) {
          this.authService.saveToken(response.token);
        }

        alert('Login Successful! Redirecting to your dashboard...');

        
        this.router.navigate(['/home']);
      },
      error: () => {
        this.message = 'Login failed ';
      }
    });
  }
}
