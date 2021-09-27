import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountComponent } from './components/account/account.component';
import { HomeComponent } from './components/layout/home/home.component';
import { AuthGuardService } from './core/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'account/login',
    pathMatch: 'full',
  }, {
    path: '',
    component: HomeComponent,
    canActivate: [ AuthGuardService ],
    children: [{
      path: '',
      loadChildren: () => import('./components/layout/layout.module').then(m => m.LayoutModule)
    }]
  },
  {
    path: 'account',
    component : AccountComponent,
    loadChildren: () => import('./components/account/account.module').then(m => m.AccountModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
