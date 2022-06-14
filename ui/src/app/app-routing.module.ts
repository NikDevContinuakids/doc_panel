import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClinicRegistrationComponent } from "./clinic-registration/clinic-registration.component";
import { ClinicComponent } from "./clinic/clinic.component";
import { DoctorDetailsComponent } from "./doctor-details/doctor-details.component";
import { DoctorPracticeDetailsComponent } from "./doctor-practice-details/doctor-practice-details.component";
import { DoctorRegistrationComponent } from "./doctor-registration/doctor-registration.component";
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
      },
      {
        path: 'doctor-details',
        component: DoctorDetailsComponent,
        data: { title: 'Doctor Details', titleI18n: 'doctor details' },
      },
      {
        path: 'doctor-registration',
        component: DoctorRegistrationComponent,
        data: { title: 'Doctor Registration', titleI18n: 'doctor registration' },
      },
      {
        path: 'doctor-practice-details',
        component: DoctorPracticeDetailsComponent,
        data: { title: 'Doctor Practice Details', titleI18n: 'doctor practice details' },
      }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
