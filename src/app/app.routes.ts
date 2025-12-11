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
import { SolutionDiscoveryComponent } from './Component/solution-discovery/solution-discovery.component';
import { SoftwareComponent } from './Component/software/software.component';
import { ScaleAgileComponent } from './Component/scale-agile/scale-agile.component';
import { ProductDevelopmentComponent } from './Component/product-development/product-development.component';
import { UxuiDesignComponent } from './Component/uxui-design/uxui-design.component';
import { AiComponent } from './Component/ai/ai.component';
import { CloudServicesComponent } from './Component/cloud-services/cloud-services.component';
import { DevopsComponent } from './Component/devops/devops.component';
import { DataComponent } from './Component/data/data.component';
import { BuisnessIntelligenceComponent } from './Component/buisness-intelligence/buisness-intelligence.component';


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
  {path: 'solution-discovery', component: SolutionDiscoveryComponent},
  {path: 'software', component: SoftwareComponent},
  {path: 'scale-agile', component: ScaleAgileComponent},
  {path: 'product-development', component: ProductDevelopmentComponent},
  {path: 'uxui-design', component: UxuiDesignComponent},
  {path: 'ai', component: AiComponent},
  {path: 'cloud-services', component: CloudServicesComponent},
  {path: 'devops', component: DevopsComponent},
  {path: 'data', component: DataComponent},
  {path: 'buisness-intelligence', component: BuisnessIntelligenceComponent},
  { path: '**', redirectTo: '', pathMatch: 'full' },

];
