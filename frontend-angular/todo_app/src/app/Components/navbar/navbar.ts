import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HarcodedAuthService } from '../../Services/harcoded-auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit{

  isUserLoggedIn : boolean = false;

  constructor(public hardcodedAuthService: HarcodedAuthService){}

  ngOnInit(){
    // this.isUserLoggedIn = this.hardcodedAuthService.isUserLoggedIn();
  }

}
