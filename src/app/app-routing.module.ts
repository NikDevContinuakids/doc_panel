import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClinicRegistrationComponent } from "./clinic-registration/clinic-registration.component";
import { ClinicComponent } from "./clinic/clinic.component";
import { FamilyComponent } from "./family/family.component";
import { OrganisationRegistrationComponent } from "./organisation-registration/organisation-registration.component";
import { OrganisationComponent } from "./organisation/organisation.component";
import { RoomRegistrationComponent } from "./room-registration/room-registration.component";
import { RoomComponent } from "./room/room.component";
import { AdminLayoutComponent } from "./theme/admin-layout/admin-layout.component";

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'organisation',
        component: OrganisationComponent,
        data: { title: 'Organisation', titleI18n: 'organisation' },
      },
      {
        path: 'organisation-registration',
        component: OrganisationRegistrationComponent,
        data: { title: 'Organisation Registration', titleI18n: 'organisation registration' },
      },
      {
        path: 'clinic',
        component: ClinicComponent,
        data: { title: 'Clinic', titleI18n: 'clinic' },
      },
      {
        path: 'clinic-registration',
        component: ClinicRegistrationComponent,
        data: { title: 'Clinic Registration', titleI18n: 'clinic registration' },
      },
      {
        path: 'room',
        component: RoomComponent,
        data: { title: 'Room', titleI18n: 'room' },
      },
      {
        path: 'room-registration',
        component: RoomRegistrationComponent,
        data: { title: 'Room Registration', titleI18n: 'room registration' },
      },
      {
        path: 'family',
        component: FamilyComponent,
        data: { title: 'Family', titleI18n: 'family' },
      }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
