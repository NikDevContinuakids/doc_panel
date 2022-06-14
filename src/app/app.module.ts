import { BrowserModule } from '@angular/platform-browser';
import { APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OrganisationRegistrationComponent } from './organisation-registration/organisation-registration.component';
import { ThemeModule } from './theme/theme.module';
import { CoreModule } from './common/core.module';
import { SharedModule } from './common/shared.module';

import { StartupService } from './common/services/startup.service';
import { FamilyComponent } from './family/family.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { map, tap } from 'rxjs/operators';
import { ApiService } from './common/services/api.service';
import { OrganisationService } from './common/services/organisation.service';
import { DefaultInterceptor } from './common/interceptor/default.interceptor';
import { FamilyService } from './common/services/family.service';
import { ClinicRegistrationComponent } from './clinic-registration/clinic-registration.component';
import { ClinicService } from './common/services/clinic.service';
import { ClinicComponent } from './clinic/clinic.component';
import { OrganisationComponent } from './organisation/organisation.component';
import { RoomComponent } from './room/room.component';
import { RoomRegistrationComponent } from './room-registration/room-registration.component';
import { CommonFuntion } from './common/commonFunction';
import { DynamicFormBuilderModule } from './common/dynamic-form-builder.module';
import { TextboxComponent } from './common/atom/textbox';
import { CommonModule } from '@angular/common';
import { fieldBuildercomponent } from './common/field-builder.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { PatientComponent } from './patient/patient.component';
import { RouterModule } from '@angular/router';
import { DoctorDetailsComponent } from './doctor-details/doctor-details.component';
import { DoctorRegistrationComponent } from './doctor-registration/doctor-registration.component';
import { DoctorPracticeDetailsComponent } from './doctor-practice-details/doctor-practice-details.component';
import { PatientAppointmentsComponent } from './patient-appointments/patient-appointments.component';
import { AddPatientAppointmentsComponent } from './add-patient-appointments/add-patient-appointments.component';
import { PatientFilesUploadComponent } from './patient-files-upload/patient-files-upload.component';
import { ShowpatientFilesComponent } from './showpatient-files/showpatient-files.component';
import { AddCreditComponent } from './add-credit/add-credit.component';
import { PatientCreditComponent } from './patient-credit/patient-credit.component';
import { AddConsentFormsComponent } from './add-consent-forms/add-consent-forms.component';
import { ConsentFormsComponent } from './consent-forms/consent-forms.component';
import { AddPackageComponent } from './add-package/add-package.component';

// bind Menu Item
export function StartupServiceFactory(startupService: StartupService) {
  return () => startupService.load();
}

// get initial value from preferences.config.json
export function getApiRoot(http: HttpClient) {
  return () => {
    return http.get('assets/preferences.config.json').pipe(
      map((response: Response) => <any>response),
      tap((data: any) => {
        ApiService.API_URL = data.API_URL;
      })
    ).toPromise();
  }
}

@NgModule({
  declarations: [
    AppComponent,
    OrganisationRegistrationComponent,
    FamilyComponent,
    ClinicRegistrationComponent,
    ClinicComponent,
    OrganisationComponent,
    RoomComponent,
    RoomRegistrationComponent,
    PatientRegistrationComponent,
    PatientComponent,
    DoctorDetailsComponent,
    DoctorRegistrationComponent,
    DoctorPracticeDetailsComponent,
    PatientAppointmentsComponent,
    AddPatientAppointmentsComponent,
    PatientFilesUploadComponent,
    ShowpatientFilesComponent,
    AddCreditComponent,
    PatientCreditComponent,
    AddConsentFormsComponent,
    ConsentFormsComponent,
    AddPackageComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    CoreModule,
    SharedModule,
    DynamicFormBuilderModule, 
    ThemeModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
  providers: [
    StartupService,
    {
      provide: APP_INITIALIZER,
      useFactory: StartupServiceFactory,
      deps: [StartupService],
      multi: true,
    },
    {
      provide: APP_INITIALIZER,
      useFactory: getApiRoot,
      deps: [HttpClient],
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: DefaultInterceptor, multi: true },
    ApiService,
    OrganisationService,
    ClinicService,
    FamilyService,
    CommonFuntion,
    HttpClient
  ],
  bootstrap: [AppComponent]
})

export class AppModule { }
