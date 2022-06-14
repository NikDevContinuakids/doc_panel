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
import { PatientRegistrationComponent } from "./patient-registration/patient-registration.component";
import { PatientComponent } from "./patient/patient.component";
import { DoctorDetailsComponent } from "./doctor-details/doctor-details.component";
import { DoctorRegistrationComponent } from "./doctor-registration/doctor-registration.component";
import { DoctorPracticeDetailsComponent } from "./doctor-practice-details/doctor-practice-details.component";
import { AddPatientAppointmentsComponent } from "./add-patient-appointments/add-patient-appointments.component";
import { PatientAppointmentsComponent } from "./patient-appointments/patient-appointments.component";
import { PatientFilesUploadComponent } from "./patient-files-upload/patient-files-upload.component";
import { ShowpatientFilesComponent } from "./showpatient-files/showpatient-files.component";
import { AddCreditComponent } from "./add-credit/add-credit.component";
import { PatientCreditComponent } from "./patient-credit/patient-credit.component"; 
import{AddConsentFormsComponent}from "./add-consent-forms/add-consent-forms.component";  
import{ConsentFormsComponent}from "./consent-forms/consent-forms.component";  
import{AddPackageComponent}from "./add-package/add-package.component";  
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
        path: 'patient-registration',
        component: PatientRegistrationComponent,
        data: { title: 'patient-registration', titleI18n: 'Patient Registration' },
      },
      {
        path: 'patient',
        component: PatientComponent,
        data: { title: 'patient', titleI18n: 'Patient' },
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
      },
      {
        path: 'add-patient-appointments',
        component: AddPatientAppointmentsComponent,
        data: { title: 'Add-Patient-Appointments', titleI18n: 'Add-Patient-Appointments' },
      },
      {
        path: 'patient-appointments',
        component: PatientAppointmentsComponent,
        data: { title: 'Patient Appointments', titleI18n: 'Patient Appointments' },
      },
      {
        path: 'patient-files-upload',
        component: PatientFilesUploadComponent,
        data: { title: 'Patient Files Upload', titleI18n: 'Patient Files Upload' },
      },
      {
        path: 'showpatient-files',
        component: ShowpatientFilesComponent,
        data: { title: 'Patient Files', titleI18n: 'Patient Files' },
      },
      {
        path: 'add-credit',
        component: AddCreditComponent,
        data: { title: 'Add Credit', titleI18n: 'Add Credit' },
      },
      {
        path: 'patient-credit',
        component: PatientCreditComponent,
        data: { title: 'Patient Credit', titleI18n: 'Patient Credit' },
      },
      {
        path:"add-consent-forms",
        component:AddConsentFormsComponent,
        data:{title: 'Add Consent Forms', titleI18n: 'Add Consent Forms'}, 
      },
      {
        path:"consent-forms",
        component:ConsentFormsComponent,
        data:{title: 'Consent Forms', titleI18n: 'Consent Forms'}, 
      },
      {
        path:"add-package",
        component:AddPackageComponent,
        data:{title: 'Add Package', titleI18n: 'Add Package'}, 
      }
    ],
  },
];  

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
