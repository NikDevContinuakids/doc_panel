import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClinicComponent } from "./clinic-details/clinic.component";
import { ClinicRegistrationComponent } from "./clinic-registration/clinic-registration.component";

const routes : Routes = [
  { path: '', redirectTo: 'clinic-details', pathMatch: 'full' },
  { path: 'clinic-details', component: ClinicComponent },
  { path: 'clinic-registration', component: ClinicRegistrationComponent },
];

@NgModule({
  imports:[RouterModule.forChild(routes)],
  exports:[RouterModule],
})

export class ClinicRoutingModule {}
