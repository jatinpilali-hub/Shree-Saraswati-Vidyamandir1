import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { Admission } from './features/admission/admission';
import { Events } from './features/events/events';
import { Gallery } from './features/gallery/gallery';
import { Notices } from './features/notices/notices';
import { Teachers } from './features/teachers/teachers';

import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { Disclaimer } from './pages/disclaimer/disclaimer';
import { Dashboard } from './dashboard/dashboard';

import { Login } from './login/login';
import { SignupComponent } from './pages/signup/signup';

import { Fees } from './pages/fees/fees';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  // Public Routes
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'signup', component: SignupComponent },

  // Protected Routes
  { path: 'admission', component: Admission, canActivate: [authGuard] },
  { path: 'events', component: Events, canActivate: [authGuard] },
  { path: 'gallery', component: Gallery, canActivate: [authGuard] },
  { path: 'notices', component: Notices, canActivate: [authGuard] },
  { path: 'teachers', component: Teachers, canActivate: [authGuard] },
  { path: 'contact-us', component: Contact, canActivate: [authGuard] },
  { path: 'about-us', component: About, canActivate: [authGuard] },

  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: 'disclaimer', component: Disclaimer },
  { path: 'fees', component: Fees, canActivate: [authGuard] },

  // 🔥 Admin Only
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },

  { path: '**', redirectTo: '' }
];