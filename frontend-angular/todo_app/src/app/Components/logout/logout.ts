import { Component, OnInit } from '@angular/core';
import { HarcodedAuthService } from '../../Services/harcoded-auth-service';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout implements OnInit{
  constructor(private hardcodedAuthService: HarcodedAuthService){}

  ngOnInit(){
    this.hardcodedAuthService.logoutUser();
  }
}
