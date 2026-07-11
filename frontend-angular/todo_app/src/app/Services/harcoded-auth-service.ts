import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HarcodedAuthService {

  authenticateUser(username:string, password:string){
    if(username==='niks019' && password==='mypass'){
      sessionStorage.setItem('loggedUser', username);
      return true;
    }
    else{
      return false;
    }
  }

  isUserLoggedIn(){
    let user = sessionStorage.getItem('loggedUser');
    if(user===null){
      return false;
    }
    else{
      return true;
    }
  }

  logoutUser(){
    sessionStorage.removeItem('loggedUser');
  }

}
