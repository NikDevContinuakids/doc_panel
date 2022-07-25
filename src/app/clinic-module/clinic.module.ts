import { NgModule } from "@angular/core";
import { DynamicFormBuilderModule } from "../common/dynamic-form-builder.module";
import { SharedModule } from "../common/shared.module";
import { ClinicComponent } from "./clinic-details/clinic.component";
import { ClinicRegistrationComponent } from "./clinic-registration/clinic-registration.component";
import { ClinicRoutingModule } from "./clinic-routing.module";

@NgModule({
  declarations:[ClinicComponent, ClinicRegistrationComponent],
  imports:[ClinicRoutingModule, SharedModule],
  exports:[SharedModule],
  providers:[]
})

export class ClinicModule {}
