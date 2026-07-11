import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { Welcome } from './Components/welcome/welcome';
import { Error } from './Components/error/error';
import { Todoslist } from './Components/todoslist/todoslist';
import { About } from './Components/about/about';
import { Contact } from './Components/contact/contact';
import { Logout } from './Components/logout/logout';
import { RouteGuard } from './Services/route-guard';
import { Todoelem } from './Components/todoelem/todoelem';

export const routes: Routes = [
    {path: '', component: Login},
    {path: 'login', component: Login},
    {path: 'logout', component: Logout, canActivate: [RouteGuard]}, // added url safety with route guard
    {path: 'welcome/:name', component: Welcome, canActivate: [RouteGuard]}, // added url safety with route guard
    {path: 'todoslist', component: Todoslist, canActivate: [RouteGuard]}, // added url safety with route guard
    {path: 'todos/:id', component: Todoelem, canActivate: [RouteGuard]}, // added url safety with route guard
    {path: 'about', component: About},
    {path: 'contact', component: Contact},
    
    // default route
    {path: '**', component: Error}
];
