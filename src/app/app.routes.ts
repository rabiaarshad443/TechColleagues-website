import { Routes } from '@angular/router';
import { HomeComponent } from './Component/home/home.component';
import { AboutComponent } from './Component/about/about.component';
import { ContactComponent } from './Component/contact/contact.component';
import { CareerComponent } from './Component/career/career.component';
import { TeamComponent } from './Component/team/team.component';
import { BankComponent } from './Component/bank/bank.component';
import { RetailComponent } from './Component/retail/retail.component';
import { HealthcareComponent } from './Component/healthcare/healthcare.component';
import { EngineeringComponent } from './Component/engineering/engineering.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  {path: 'contact', component: ContactComponent},
  {path: 'career', component: CareerComponent},
  {path: 'team', component: TeamComponent},
  {path: 'bank', component: BankComponent},
  {path: 'retail', component: RetailComponent},
  {path: 'healthcare', component: HealthcareComponent},
  {path: 'engineering', component: EngineeringComponent},
];
