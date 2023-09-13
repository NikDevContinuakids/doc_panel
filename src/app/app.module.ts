import { BrowserModule } from '@angular/platform-browser';
import { APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OrganisationRegistrationComponent } from './organisation-registration/organisation-registration.component';
import { ThemeModule } from './theme/theme.module';
import { CoreModule } from './common/core.module';
import { SharedModule } from './common/shared.module';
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
import { CommonModule, DatePipe } from '@angular/common';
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
import { OTNonEquilibriumCoordinationExamComponent } from './otnon-equilibrium-coordination-exam/otnon-equilibrium-coordination-exam.component';
import { OTEquilibriumCoOrdinationExamComponent } from './otequilibrium-co-ordination-exam/otequilibrium-co-ordination-exam.component';
import { OTCognitionAndPerceptionSkillsComponent } from './otcognition-and-perception-skills/otcognition-and-perception-skills.component';
import { OTSensoryExamComponent } from './otsensory-exam/otsensory-exam.component';
import { OTSensoryProfileComponent } from './otsensory-profile/otsensory-profile.component';
import { OTAdditionalInfoComponent } from './otadditional-info/otadditional-info.component';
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
import { DynamicFormBuilderComponent } from './common/dynamic-form-builder.component';
import { DynamicSearchBuilderComponent } from './common/dynamic-search-builder.component';
import { DynamichistorycardsComponent } from './common/dynamic-history-cards';
import { AppointmentsDetailsComponent } from './appointments-details/appointments-details.component';
import { DoctorAppointmentComponent } from './doctor-appointment/doctor-appointment.component';
import { RoleDashboardComponent } from './dashboard/role-dashboard.component';
import { DoctorAppointmentDashboardComponent } from './doctor-appointment-dashboard/doctor-appointment-dashboard.component';
import { MedicalPatientProfileComponent } from './medical-patient-profile/medical-patient-profile.component';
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
import { AdminComponent } from './admin/admin.component';
import { ReportsComponent } from './reports/reports.component';
import {NgDynamicBreadcrumbModule} from "ng-dynamic-breadcrumb";
import {MatButtonModule} from '@angular/material/button';
import {MatTableModule} from '@angular/material/table';
import { PrescriptionComponent } from './prescription/prescription.component';
import { AddInvoiceComponent } from './add-invoice/add-invoice.component';
import { AddCouponsComponent } from './add-coupons/add-coupons.component';
import { BigModelCodeComponent } from './big-model-code/big-model-code.component';
import { NavigationComponent } from './navigation/navigation.component';
import { PatientinvoiceComponent } from './patientinvoice/patientinvoice.component';
import { ShowPatientProfileComponent } from './show-patient-profile/show-patient-profile.component';
import { PartnerOrgsComponent } from './partner-orgs/partner-orgs.component';
import { LoyaltyPointsComponent } from './loyalty-points/loyalty-points.component';
import { ShowCouponComponent } from './show-coupon/show-coupon.component';
import { ShowInvoiceComponent } from './show-invoice/show-invoice.component';
import { ShowPackageComponent } from './show-package/show-package.component';
import { ShowAppointmentsComponent } from './show-appointments/show-appointments.component';
import { SpinnerComponent } from './spinner/spinner.component';
import { CollectionReportComponent } from './collection-report/collection-report.component';
import { AddPartnerOrgsComponent } from './add-partner-orgs/add-partner-orgs.component';
import { ClinicComponent } from './clinic-details/clinic.component';
import { ClinicRegistrationComponent } from './clinic-registration/clinic-registration.component';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { PresentPackageComponent } from './present-package/present-package.component';
import { PackageInvoiceComponent } from './package-invoice/package-invoice.component';
import { DoctorReferredByComponent } from './doctor-referred-by/doctor-referred-by.component';
import { ShowReferredByDoctorComponent } from './show-referred-by-doctor/show-referred-by-doctor.component';
import { BranchRightsComponent } from './branch-rights/branch-rights.component';
import { WindowService } from './common/services/window.service';
import { NewPatientVisitComponent } from './new-patient-visit/new-patient-visit.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { DoctorPatientComponent } from './doctor-patient/doctor-patient.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { DoctorBankDetailsComponent } from './doctor-bank-details/doctor-bank-details.component';
import { DoctorReportComponent } from './doctor-report/doctor-report.component';
import { CustomerSupportComponent } from './customer-support/customer-support.component';
import { SendMessageComponent } from './send-message/send-message.component';
import { DoctorAboutComponent } from './doctor-about/doctor-about.component';
import { TherapistComponent } from './therapist/therapist.component';
import { AddTherapistComponent } from './add-therapist/add-therapist.component';
import { StartupService } from './common/services/startup.service';
import { PatientService } from './common/services/patient.service';
import { AddStaffComponent } from './add-staff/add-staff.component';
import { StaffComponent } from './staff/staff.component';
import { OTHandFunctionsComponent } from './othand-functions/othand-functions.component';
import { PTFunctionalAbilitiesComponent } from './ptfunctional-abilities/ptfunctional-abilities.component';
import { STOroperipheralExamComponent } from './st-oroperipheral-exam/st-oroperipheral-exam.component';
import { ViewInvoiceComponent } from './view-invoice/view-invoice.component';
import { ViewVisitReasonComponent } from './view-visit-reason/view-visit-reason.component';
import { ShowPrescriptionComponent } from './show-prescription/show-prescription.component';
import { ViewPackageComponent } from './view-package/view-package.component';
import { ViewPartnerOrgsComponent } from './view-partner-orgs/view-partner-orgs.component';
import { AvailablePartnerOrgsComponent } from './available-partner-orgs/available-partner-orgs.component';
import { DueBalanceInvoiceComponent } from './due-balance-invoice/due-balance-invoice.component';
import { PartnerInvoiceComponent } from './partner-invoice/partner-invoice.component';
import { PartnerOrgInvoiceComponent } from './partner-org-invoice/partner-org-invoice.component';
import { MasterInvoiceComponent } from './master-invoice/master-invoice.component';
import { ViewCreditComponent } from './view-credit/view-credit.component';
import { PackageUsageComponent } from './package-usage/package-usage.component';
import { ShowProvisionalDiagnosisComponent } from './show-provisional-diagnosis/show-provisional-diagnosis.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { AssignPolicyComponent } from './assign-policy/assign-policy.component';
import { PerceptualAndVisualMotorAbilityComponent } from './perceptual-and-visual-motor-ability/perceptual-and-visual-motor-ability.component';
import { PolicyDetailsComponent } from './policy-details/policy-details.component';
import { WechslerIndividualAchievementTestComponent } from './wechsler-individual-achievement-test/wechsler-individual-achievement-test.component';
import { PatientReportComponent } from './patient-report/patient-report.component';
import { IndianScaleForAssessmentOfAutismComponent } from './indian-scale-for-assessment-of-autism/indian-scale-for-assessment-of-autism.component';
import { HouseTreePersonTestComponent } from './house-tree-person-test/house-tree-person-test.component';
import { HumanFormDrawingTestComponent } from './human-form-drawing-test/human-form-drawing-test.component';
import { ScreenForChildAnxietyRelatedDisordersComponent } from './screen-for-child-anxiety-related-disorders/screen-for-child-anxiety-related-disorders.component';
import { CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent } from './center-for-epidemiological-studies-depression-scale-for-children/center-for-epidemiological-studies-depression-scale-for-children.component';
import { DSMVCriteriaComponent } from './dsm-v-criteria/dsm-v-criteria.component';
import { DSMVCriteriaForASDComponent } from './dsm-v-criteria-for-asd/dsm-v-criteria-for-asd.component';
import { DSMVCriteriaForADHDComponent } from './dsm-v-criteria-for-adhd/dsm-v-criteria-for-adhd.component';
import { AnalyticsComponent } from './analytics/analytics.component';
import { HighchartsChartModule } from 'highcharts-angular';
import { DeleteAccountComponent } from './delete-account/delete-account.component';
import { ParentsQuestionCkfuScaleComponent } from './parents-question-ckfu-scale/parents-question-ckfu-scale.component';
import { SocialResponsivenessScaleTwoComponent } from './social-responsiveness-scale-two/social-responsiveness-scale-two.component';
import { LoaderComponent } from './loader/loader.component';
import { ShowArticlesComponent } from './show-articles/show-articles.component';
import { AutismSpectrumDisorderComponent } from './autism-spectrum-disorder/autism-spectrum-disorder.component';
import { AutismMythsAndFactsComponent } from './autism-myths-and-facts/autism-myths-and-facts.component';
import { AdhdComponent } from './adhd/adhd.component';
import { DyslexiaComponent } from './dyslexia/dyslexia.component';
import { DownSyndromeComponent } from './down-syndrome/down-syndrome.component';
import { CerebralPalsyComponent } from './cerebral-palsy/cerebral-palsy.component';
import { CkAutismScreeningComponent } from './ck-autism-screening/ck-autism-screening.component';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { DiagnosticFormulationsComponent } from './diagnostic-formulations/diagnostic-formulations.component';
import { ProvisionalDiagnosisFormComponent } from './provisional-diagnosis-form/provisional-diagnosis-form.component';
import { ParentConcernFormComponent } from './parent-concern-form/parent-concern-form.component';
import { LanguageExposureFormComponent } from './language-exposure-form/language-exposure-form.component';
import { AllPatientProfileComponent } from './all-patient-profile/all-patient-profile.component';

// import { WindowRefService } from './window-ref.service';
// import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
// import { BreadcrumbModule } from '@syncfusion/ej2-angular-navigations';


// bind Menu Item
// export function StartupServiceFactory(startupService: StartupService) {
//   return () => startupService.load();
// }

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


const firebaseConfig = {
  apiKey: "AIzaSyBsWYn88qdmVxW96leeKJjinrO9gyxPml0",
  authDomain: "continua-kids.firebaseapp.com",
  projectId: "continua-kids",
  storageBucket: "continua-kids.appspot.com",
  messagingSenderId: "1008180579589",
  appId: "1:1008180579589:web:75a4a64999acdc28cd3b6c",
  measurementId: "G-2C945EZ4PS"
};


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
    NavigationComponent,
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
    ClinicComponent,
    ClinicRegistrationComponent,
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
    AddProductCategoryComponent,
    AdminComponent,
    ReportsComponent,
    PrescriptionComponent,
    AddInvoiceComponent,
    AddCouponsComponent,
    BigModelCodeComponent,
    PatientinvoiceComponent,
    ShowPatientProfileComponent,
    PartnerOrgsComponent,
    LoyaltyPointsComponent,
    ShowCouponComponent,
    ShowInvoiceComponent,
    ShowPackageComponent,
    ShowAppointmentsComponent,
    SpinnerComponent,
    CollectionReportComponent,
    AddPartnerOrgsComponent,
    PresentPackageComponent,
    PackageInvoiceComponent,
    DoctorReferredByComponent,
    ShowReferredByDoctorComponent,
    BranchRightsComponent,
    NewPatientVisitComponent,
    DoctorPatientComponent,
    DoctorProfileComponent,
    DoctorBankDetailsComponent,
    DoctorReportComponent,
    CustomerSupportComponent,
    SendMessageComponent,
    DoctorAboutComponent,
    TherapistComponent,
    AddTherapistComponent,
    AddStaffComponent,
    StaffComponent,
    ViewInvoiceComponent,
    ViewVisitReasonComponent,
    ShowPrescriptionComponent,
    ViewPackageComponent,
    ViewPartnerOrgsComponent,
    AvailablePartnerOrgsComponent,
    DueBalanceInvoiceComponent,
    PartnerInvoiceComponent,
    PartnerOrgInvoiceComponent,
    MasterInvoiceComponent,
    ViewCreditComponent,
    PackageUsageComponent,
    ShowProvisionalDiagnosisComponent,
    AssignPolicyComponent,
    PerceptualAndVisualMotorAbilityComponent,
    PolicyDetailsComponent,
    WechslerIndividualAchievementTestComponent,
    PatientReportComponent,
    IndianScaleForAssessmentOfAutismComponent,
    HouseTreePersonTestComponent,
    HumanFormDrawingTestComponent,
    ScreenForChildAnxietyRelatedDisordersComponent,
    CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent,
    DSMVCriteriaComponent,
    DSMVCriteriaForASDComponent,
    DSMVCriteriaForADHDComponent,
    AnalyticsComponent,
    DeleteAccountComponent,
    ParentsQuestionCkfuScaleComponent,
    SocialResponsivenessScaleTwoComponent,
    LoaderComponent,
    ShowArticlesComponent,
    AutismSpectrumDisorderComponent,
    AutismMythsAndFactsComponent,
    AdhdComponent,
    DyslexiaComponent,
    DownSyndromeComponent,
    CerebralPalsyComponent,
    CkAutismScreeningComponent,
    DiagnosticFormulationsComponent,
    ProvisionalDiagnosisFormComponent,
    ParentConcernFormComponent,
    LanguageExposureFormComponent,
    AllPatientProfileComponent
    // BreadcrumbModule
    // BreadcrumbComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    CoreModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgToastModule,
    NgDynamicBreadcrumbModule,
    MatButtonModule,
    MatTableModule,
    Ng2SearchPipeModule,
    NgMultiSelectDropDownModule.forRoot(),
    NgSelectModule,
    HighchartsChartModule,
    CKEditorModule,
  
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
  providers: [
    // StartupService,
    // {
    //   provide: APP_INITIALIZER,
    //   useFactory: StartupServiceFactory,
    //   deps: [StartupService],
    //   multi: true,
    // },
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
    LocalStorageService,
    WindowService,
    DatePipe,
    // WindowRefService
  ],
  exports:[SharedModule,ThemeModule],
  bootstrap: [AppComponent]
})

export class AppModule {}
