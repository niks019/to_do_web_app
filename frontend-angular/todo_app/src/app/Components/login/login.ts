import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HarcodedAuthService } from '../../Services/harcoded-auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login{
  username : string = 'niks019';
  password : string = 'mypass';
  invalidLogin : boolean = false;
  incorrectLoginErrorMessage: string = 'Invalid Credentials! Try again.';

  constructor(private router: Router,
    private hardcodedAuthService: HarcodedAuthService
  ){}
  
  handleLogin(){
    if(this.hardcodedAuthService.authenticateUser(this.username, this.password)){
      this.invalidLogin = false;
      this.router.navigate(['welcome', this.username])
    }
    else{
      this.invalidLogin = true;
    }
  }
}
