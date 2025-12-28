import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { ServiceDetail } from './pages/service-detail/service-detail';
import { Careers } from './pages/careers/careers';
import { Industries } from './pages/industries/industries';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'services', component: Services },
    { path: 'service-detail/:id', component: ServiceDetail },
    { path: 'careers', component: Careers },
    { path: 'industries', component: Industries },
    { path: 'contact', component: Contact },
    { path: '', redirectTo: '/home', pathMatch: 'full' }
];
