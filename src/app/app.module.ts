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
// import { ClinicRegistrationComponent } from './clinic-registration/clinic-registration.component';
import { ClinicService } from './common/services/clinic.service';
// import { ClinicComponent } from './clinic-module/clinic-details/clinic.component';
import { OrganisationComponent } from './organisation/organisation.component';
import { RoomComponent } from './room-details/room.component';
import { RoomRegistrationComponent } from './room-registration/room-registration.component';
import { CommonFuntion } from './common/commonFunction';
import { DynamicFormBuilderModule } from './common/dynamic-form-builder.module';
import { TextboxComponent } from './common/atom/textbox';
import { CommonModule } from '@angular/common';
import { fieldBuildercomponent } from './common/field-builder.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { PatientComponent } from './patient/patient.component';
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
import { HistoryComponent } from './history/history.component';
import { VisitreasonComponent } from './visitreason/visitreason.component';
import { PatientpasthistoryComponent } from './patientpasthistory/patientpasthistory.component';
import { PrenatalhistoryComponent } from './prenatalhistory/prenatalhistory.component';
import { PatientBirthHistoryComponent } from './patient-birth-history/patient-birth-history.component';
import { PatientDevelopmentalHistoryComponent } from './patient-developmental-history/patient-developmental-history.component';
import { SpeechDevelopmentHistoryComponent } from './speech-development-history/speech-development-history.component';
import { SocialhistoryComponent } from './socialhistory/socialhistory.component';
import { MedicalhistoryComponent } from './medicalhistory/medicalhistory.component';
import { FamilyhistoryComponent } from './familyhistory/familyhistory.component';
import { EducationhistoryComponent } from './educationhistory/educationhistory.component';
import { StutteringhistoryComponent } from './stutteringhistory/stutteringhistory.component';
import { PatientExaminationComponent } from './patient-examination/patient-examination.component';
import { VitalsExamComponent } from './vitals-exam/vitals-exam.component';
import { GeneralExamComponent } from './general-exam/general-exam.component';
import { SystemicExamComponent } from './systemic-exam/systemic-exam.component';
import { ProgmaticSkillsExamComponent } from './progmatic-skills-exam/progmatic-skills-exam.component';
import { STArticulationSpeechIntelligibilityExamComponent } from './starticulation-speech-intelligibility-exam/starticulation-speech-intelligibility-exam.component';
import { STArticulationVoiceExamComponent } from './starticulation-voice-exam/starticulation-voice-exam.component';
import { CognitivePrerequitesComponent } from './cognitive-prerequites/cognitive-prerequites.component';
import { STVerbalCommunicationComponent } from './stverbal-communication/stverbal-communication.component';
import { STNonVerbalCommunicationComponent } from './stnon-verbal-communication/stnon-verbal-communication.component';
import { OTHandFunctionsComponent } from './othand-functions/othand-functions.component';
import { OTNonEquilibriumCoordinationExamComponent } from './otnon-equilibrium-coordination-exam/otnon-equilibrium-coordination-exam.component';
import { OTEquilibriumCoOrdinationExamComponent } from './otequilibrium-co-ordination-exam/otequilibrium-co-ordination-exam.component';
import { OTCognitionAndPerceptionSkillsComponent } from './otcognition-and-perception-skills/otcognition-and-perception-skills.component';
import { OTSensoryExamComponent } from './otsensory-exam/otsensory-exam.component';
import { OTSensoryProfileComponent } from './otsensory-profile/otsensory-profile.component';
import { OTAdditionalInfoComponent } from './otadditional-info/otadditional-info.component';
import { PTFunctionalAbilitiesComponent } from './ptfunctional-abilities/ptfunctional-abilities.component';
import { PTFunctionalLimitationsComponent } from './ptfunctional-limitations/ptfunctional-limitations.component';
import { PTPosturalSystemAlignmentComponent } from './ptpostural-system-alignment/ptpostural-system-alignment.component';
import { PTPosturalSystemBOSComponent } from './ptpostural-system-bos/ptpostural-system-bos.component';
import { PTPosturalSystemCOMComponent } from './ptpostural-system-com/ptpostural-system-com.component';
import { PTAnticipatoryControlComponent } from './ptanticipatory-control/ptanticipatory-control.component';
import { TestcomponentComponent } from './testcomponent/testcomponent.component';
import { PtMovementSystemImpairmentComponent } from './pt-movement-system-impairment/pt-movement-system-impairment.component';
import { PTRangeSpeedOfMovementComponent } from './pt-range-speed-of-movement/pt-range-speed-of-movement.component';
import { PTPosturalCounterBalanceComponent } from './pt-postural-counter-balance/pt-postural-counter-balance.component';
import { PTPosturalImpairmentsComponent } from './pt-postural-impairments/pt-postural-impairments.component';
import { PTMovementSystemComponent } from './pt-movement-system/pt-movement-system.component';
import { PTMovementStrategiesComponent } from './pt-movement-strategies/pt-movement-strategies.component';
import { PTStabilityMobilityComponent } from './pt-stability-mobility/pt-stability-mobility.component';
import { PTRegulatorySystemComponent } from './pt-regulatory-system/pt-regulatory-system.component';
import { PTNeurometerSystemComponent } from './pt-neurometer-system/pt-neurometer-system.component';
import { PTMusculoskeletalSystemComponent } from './pt-musculoskeletal-system/pt-musculoskeletal-system.component';
import { PTSensorySystemComponent } from './pt-sensory-system/pt-sensory-system.component';
import { PTCognitiveSystemComponent } from './pt-cognitive-system/pt-cognitive-system.component';
import { NICHQVanderbiltADHDParentComponent } from './nichq-vanderbilt-adhd-parent/nichq-vanderbilt-adhd-parent.component';
import { SequinFormBoardTestComponent } from './sequin-form-board-test/sequin-form-board-test.component';
import { ChildhoodAutismRatingScaleComponent } from './childhood-autism-rating-scale/childhood-autism-rating-scale.component';
import { VinelandSocialMaturityScaleComponent } from './vineland-social-maturity-scale/vineland-social-maturity-scale.component';
import { GeselsDrawingTestOfIntelligenceComponent } from './gesels-drawing-test-of-intelligence/gesels-drawing-test-of-intelligence.component';
import { MalinIntelligenceScaleForIndianChildrenComponent } from './malin-intelligence-scale-for-indian-children/malin-intelligence-scale-for-indian-children.component';
import { DevelopmentalProfileComponent } from './developmental-profile/developmental-profile.component';
import { ConnersParentRatingScaleComponent } from './conners-parent-rating-scale/conners-parent-rating-scale.component';
import { ChildBehaviorChecklistComponent } from './child-behavior-checklist/child-behavior-checklist.component';
import { RavenStandardProgressiveMatricesComponent } from './raven-standard-progressive-matrices/raven-standard-progressive-matrices.component';
import { ReceptiveLanguageAssessmentComponent } from './receptive-language-assessment/receptive-language-assessment.component';
import { ExpressiveLanguageAssessmentComponent } from './expressive-language-assessment/expressive-language-assessment.component';
import { StutteringAssessmentComponent } from './stuttering-assessment/stuttering-assessment.component';
import { SpecialEdAssessmentTwoYearsComponent } from './special-ed-assessment-two-years/special-ed-assessment-two-years.component';
import { SpecialEdAssessmentSevenYearsComponent } from './special-ed-assessment-seven-years/special-ed-assessment-seven-years.component';
import { SpecialEdAssessmentFourYearsComponent } from './special-ed-assessment-four-years/special-ed-assessment-four-years.component';
import { SpecialEdAssessmentThreeYearsComponent } from './special-ed-assessment-three-years/special-ed-assessment-three-years.component';
import { STOroperipheralExamComponent } from './st-oroperipheral-exam/st-oroperipheral-exam.component';
import { SpecialEdAssessmentThreeFourYearsComponent } from './special-ed-assessment-three-four-years/special-ed-assessment-three-four-years.component';
import { TestcompComponent } from './testcomp/testcomp.component';
import { NgToastModule } from 'ng-angular-popup';
import { PatientAssessmentsComponent } from './patient-assessments/patient-assessments.component';
import { PatientAssessmentsService } from './common/services/patient-assessments.service';
import { AddSessionNoteComponent } from './add-session-note/add-session-note.component';
import { AddProvisionalDiagnosisComponent } from './add-provisional-diagnosis/add-provisional-diagnosis.component';
import { CKASAssessmentComponent } from './ckas-assessment/ckas-assessment.component';
import { ContinuaKidsDevelopmentScreeningAssessmentComponent } from './continua-kids-development-screening-assessment/continua-kids-development-screening-assessment.component';
import { HamiltonAnxientyRatingScaleAssessmentComponent } from './hamilton-anxienty-rating-scale-assessment/hamilton-anxienty-rating-scale-assessment.component';
import { HamiltonDepressionRatingScaleAssessmentComponent } from './hamilton-depression-rating-scale-assessment/hamilton-depression-rating-scale-assessment.component';
import { PatientProfileComponent } from './patient-profile/patient-profile.component';
import { PatientReviewComponent } from './patient-review/patient-review.component';
import { PatientSessionnoteComponent } from './patient-sessionnote/patient-sessionnote.component';
import { PHQ9AssessmentComponent } from './phq9-assessment/phq9-assessment.component';
import { PatientUploadFileComponent } from './patient-upload-file/patient-upload-file.component';
import { PatientReviewService } from './common/services/patient-review.service';
import { PatientUploadFilesService } from './common/services/patient-upload-files.service';
import { ClinicModule } from './clinic-module/clinic.module';
import { DynamicFormBuilderComponent } from './common/dynamic-form-builder.component';
import { DynamicSearchBuilderComponent } from './common/dynamic-search-builder.component';
import { DynamichistorycardsComponent } from './common/dynamic-history-cards';
import { AppointmentsDetailsComponent } from './appointments-details/appointments-details.component';
import { DoctorAppointmentComponent } from './doctor-appointment/doctor-appointment.component';
import { RoleDashboardComponent } from './dashboard/role-dashboard.component';
import { DoctorAppointmentDashboardComponent } from './doctor-appointment-dashboard/doctor-appointment-dashboard.component';
import { MedicalPatientProfileComponent } from './medical-patient-profile/medical-patient-profile.component';
import { PatientService } from './common/services/patient.service';
import { MedicalPastConsultsComponent } from './medical-past-consults/medical-past-consults.component';
import { UserRightComponent } from './user-right/user-right.component';
import { TypeofPipe } from './common/pipe/typeOf';
import { DoctorMadicalHistoryComponent } from './doctor-madical-history/doctor-madical-history.component';
import { DoctorExaminationHistoryComponent } from './doctor-examination-history/doctor-examination-history.component';
import { DoctorSessionProgressComponent } from './doctor-session-progress/doctor-session-progress.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { UserRightsDetailsComponent } from './user-rights-details/user-rights-details.component';
import { ProductAndServiceComponent } from './product-and-service/product-and-service.component';
import { CategoriesComponent } from './categories/categories.component';
import { ServicesComponent } from './services/services.component';
import { AddCategoryComponent } from './add-category/add-category.component';
import { AddServiceComponent } from './add-service/add-service.component';
import { AboutComponent } from './about/about.component';
import { PreTreatmentComponent } from './pre-treatment/pre-treatment.component';
import { ImagesComponent } from './images/images.component';
import { PostTreatmentComponent } from './post-treatment/post-treatment.component';
import { VideosComponent } from './videos/videos.component';
import { ProductsComponent } from './products/products.component';
import { AddProductComponent } from './add-product/add-product.component';
import { ProductAboutComponent } from './product-about/product-about.component';
import { PromotionsComponent } from './promotions/promotions.component';
import { AddPromotionComponent } from './add-promotion/add-promotion.component';
import { ProductPackagesComponent } from './product-packages/product-packages.component';
import { AddProductPackageComponent } from './add-product-package/add-product-package.component';
import { ProductPackageEditComponent } from './product-package-edit/product-package-edit.component';
import { ProductPackageViewComponent } from './product-package-view/product-package-view.component';
import { AddInventoryQuantityComponent } from './add-inventory-quantity/add-inventory-quantity.component';
import { DeductInventoryQuantityComponent } from './deduct-inventory-quantity/deduct-inventory-quantity.component';
import { InventoryConsumablesComponent } from './inventory-consumables/inventory-consumables.component';
import { InventoryEquipmentsComponent } from './inventory-equipments/inventory-equipments.component';
import { InventoryProductsComponent } from './inventory-products/inventory-products.component';
import { AddInventoryComponent } from './add-inventory/add-inventory.component';
import { InventoryComponent } from './inventory/inventory.component';
import { DoctorAllAppointmentsComponent } from './doctor-all-appointments/doctor-all-appointments.component';
import { CrmDetailsComponent } from './crm-details/crm-details.component';
import { CRMService } from './common/services/crm.service';
import { PatientInvestigationComponent } from './patient-investigation/patient-investigation.component';
import { DoctorPatientServiceComponent } from './doctor-patient-service/doctor-patient-service.component';
import { AddDoctorPatientServiceComponent } from './add-doctor-patient-service/add-doctor-patient-service.component';
import { LocalStorageService } from './common/services/localStorage.service';
import { ProductCategoriesComponent } from './product-categories/product-categories.component';
import { AddProductCategoryComponent } from './add-product-category/add-product-category.component';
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
        ApiService.PopupTimeout = data.PopupTimeout;
      })
    ).toPromise();
  }
}

@NgModule({
  declarations: [
    AppComponent,
    OrganisationRegistrationComponent,
    FamilyComponent,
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
    AddPackageComponent,
    HistoryComponent,
    VisitreasonComponent,
    PatientpasthistoryComponent,
    PrenatalhistoryComponent,
    PatientBirthHistoryComponent,
    PatientDevelopmentalHistoryComponent,
    SpeechDevelopmentHistoryComponent,
    SocialhistoryComponent,
    MedicalhistoryComponent,
    FamilyhistoryComponent,
    EducationhistoryComponent,
    StutteringhistoryComponent,
    PatientExaminationComponent,
    VitalsExamComponent,
    GeneralExamComponent,
    SystemicExamComponent,
    ProgmaticSkillsExamComponent,
    STArticulationSpeechIntelligibilityExamComponent,
    STArticulationVoiceExamComponent,
    CognitivePrerequitesComponent,
    STVerbalCommunicationComponent,
    STNonVerbalCommunicationComponent,
    OTHandFunctionsComponent,
    OTNonEquilibriumCoordinationExamComponent,
    OTEquilibriumCoOrdinationExamComponent,
    OTCognitionAndPerceptionSkillsComponent,
    OTSensoryExamComponent,
    OTSensoryProfileComponent,
    OTAdditionalInfoComponent,
    PTFunctionalAbilitiesComponent,
    PTFunctionalLimitationsComponent,
    PTPosturalSystemAlignmentComponent,
    PTPosturalSystemBOSComponent,
    PTPosturalSystemCOMComponent,
    PTAnticipatoryControlComponent,
    TestcomponentComponent,
    PtMovementSystemImpairmentComponent,
    PTRangeSpeedOfMovementComponent,
    PTPosturalCounterBalanceComponent,
    PTPosturalImpairmentsComponent,
    PTMovementSystemComponent,
    PTMovementStrategiesComponent,
    PTStabilityMobilityComponent,
    PTRegulatorySystemComponent,
    PTNeurometerSystemComponent,
    PTMusculoskeletalSystemComponent,
    PTSensorySystemComponent,
    PTCognitiveSystemComponent,
    NICHQVanderbiltADHDParentComponent,
    SequinFormBoardTestComponent,
    ChildhoodAutismRatingScaleComponent,
    VinelandSocialMaturityScaleComponent,
    GeselsDrawingTestOfIntelligenceComponent,
    MalinIntelligenceScaleForIndianChildrenComponent,
    DevelopmentalProfileComponent,
    ConnersParentRatingScaleComponent,
    ChildBehaviorChecklistComponent,
    RavenStandardProgressiveMatricesComponent,
    ReceptiveLanguageAssessmentComponent,
    ExpressiveLanguageAssessmentComponent,
    StutteringAssessmentComponent,
    SpecialEdAssessmentTwoYearsComponent,
    SpecialEdAssessmentSevenYearsComponent,
    SpecialEdAssessmentFourYearsComponent,
    SpecialEdAssessmentThreeYearsComponent,
    STOroperipheralExamComponent,
    SpecialEdAssessmentThreeFourYearsComponent,
    TestcompComponent,
    PatientAssessmentsComponent,
    CKASAssessmentComponent,
    PHQ9AssessmentComponent,
    ContinuaKidsDevelopmentScreeningAssessmentComponent,
    HamiltonAnxientyRatingScaleAssessmentComponent,
    HamiltonDepressionRatingScaleAssessmentComponent,
    PatientProfileComponent,
    PatientSessionnoteComponent,
    AddSessionNoteComponent,
    // PatientUploadFileComponent,
    AddProvisionalDiagnosisComponent,
    // PatientReviewComponent,
    // DynamicFormBuilderComponent,
    // DynamicSearchBuilderComponent,
    // DynamichistorycardsComponent,
    AppointmentsDetailsComponent,
    DoctorAppointmentComponent,
    RoleDashboardComponent,
    DoctorAppointmentDashboardComponent,
    MedicalPatientProfileComponent,
    MedicalPastConsultsComponent,
    UserRightComponent,
    TypeofPipe,
    DoctorMadicalHistoryComponent,
    DoctorExaminationHistoryComponent,
    DoctorSessionProgressComponent,
    AddUserComponent,
    UserDetailsComponent,
    UserRightsDetailsComponent,
    ProductAndServiceComponent,
    CategoriesComponent,
    ServicesComponent,
    AddCategoryComponent,
    AddServiceComponent,
    AboutComponent,
    PreTreatmentComponent,
    PostTreatmentComponent,
    ImagesComponent,
    VideosComponent,
    ProductsComponent,
    AddProductComponent,
    ProductAboutComponent,
    PromotionsComponent,
    AddPromotionComponent,
    ProductPackagesComponent,
    AddProductPackageComponent,
    ProductPackageViewComponent,
    ProductPackageEditComponent,
    InventoryProductsComponent,
    AddInventoryComponent,
    HistoryComponent,
    DeductInventoryQuantityComponent,
    AddInventoryQuantityComponent,
    InventoryConsumablesComponent,
    InventoryEquipmentsComponent,
    InventoryComponent,
    DoctorAllAppointmentsComponent,
    CrmDetailsComponent,
    PatientInvestigationComponent,
    PatientReviewComponent,
    DoctorPatientServiceComponent,
    AddDoctorPatientServiceComponent,
    ProductCategoriesComponent,
    AddProductCategoryComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    CoreModule,
    SharedModule,
    ThemeModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgToastModule,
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
    HttpClient,
    PatientAssessmentsService,
    PatientReviewService,
    PatientUploadFilesService,
    PatientService,
    CRMService,
    LocalStorageService
  ],
  exports:[SharedModule],
  bootstrap: [AppComponent]
})

export class AppModule {}
