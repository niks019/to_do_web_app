import { Injectable } from '@angular/core';
import { HarcodedAuthService } from './harcoded-auth-service';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class RouteGuard implements CanActivate{
  constructor(private hardcodedAuthService: HarcodedAuthService,
    private router: Router
  ){}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
    if(this.hardcodedAuthService.isUserLoggedIn()){
      return true;
    }
    else{
      this.router.navigate(['login'])
      return false;
    }
  }
}
