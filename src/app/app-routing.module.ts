import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
// import { ClinicRegistrationComponent } from "./clinic-registration/clinic-registration.component";
import { ClinicComponent } from './clinic-module/clinic-details/clinic.component';
import { FamilyComponent } from './family/family.component';
import { OrganisationRegistrationComponent } from './organisation-registration/organisation-registration.component';
import { OrganisationComponent } from './organisation/organisation.component';
// import { RoomRegistrationComponent } from "./room-registration/room-registration.component";
// import { RoomComponent } from "./room/room.component";
import { AdminLayoutComponent } from './theme/admin-layout/admin-layout.component';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { PatientComponent } from './patient/patient.component';
import { DoctorDetailsComponent } from './doctor-details/doctor-details.component';
import { DoctorRegistrationComponent } from './doctor-registration/doctor-registration.component';
import { DoctorPracticeDetailsComponent } from './doctor-practice-details/doctor-practice-details.component';
import { AddPatientAppointmentsComponent } from './add-patient-appointments/add-patient-appointments.component';
import { PatientAppointmentsComponent } from './patient-appointments/patient-appointments.component';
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
import { PatientAssessmentsComponent } from './patient-assessments/patient-assessments.component';
import { CKASAssessmentComponent } from './ckas-assessment/ckas-assessment.component';
import { PHQ9AssessmentComponent } from './phq9-assessment/phq9-assessment.component';
import { ContinuaKidsDevelopmentScreeningAssessmentComponent } from './continua-kids-development-screening-assessment/continua-kids-development-screening-assessment.component';
import { HamiltonAnxientyRatingScaleAssessmentComponent } from './hamilton-anxienty-rating-scale-assessment/hamilton-anxienty-rating-scale-assessment.component';
import { HamiltonDepressionRatingScaleAssessmentComponent } from './hamilton-depression-rating-scale-assessment/hamilton-depression-rating-scale-assessment.component';
import { PatientSessionnoteComponent } from './patient-sessionnote/patient-sessionnote.component';
import { AddProvisionalDiagnosisComponent } from './add-provisional-diagnosis/add-provisional-diagnosis.component';
import { PatientReviewComponent } from './patient-review/patient-review.component';
import { AddSessionNoteComponent } from './add-session-note/add-session-note.component';
import { PatientProfileComponent } from './patient-profile/patient-profile.component';
import { AppointmentsDetailsComponent } from './appointments-details/appointments-details.component';
import { DoctorAppointmentComponent } from './doctor-appointment/doctor-appointment.component';
import { RoleDashboardComponent } from './dashboard/role-dashboard.component';
import { HeaderLayoutComponent } from './theme/header-layout/header-layout.component';
import { AuthLayoutComponent } from './theme/auth-layout/auth-layout.component';
import { LoginComponent } from './theme/auth-layout/login/login.component';
import { DoctorAppointmentDashboardComponent } from './doctor-appointment-dashboard/doctor-appointment-dashboard.component';
import { UserRightComponent } from './user-right/user-right.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { ClinicRegistrationComponent } from './clinic-module/clinic-registration/clinic-registration.component';
import { DoctorService } from './common/services/doctor.service';
import { UserRightsDetailsComponent } from './user-rights-details/user-rights-details.component';
import { ProductAndServiceComponent } from './product-and-service/product-and-service.component';
import { AddCategoryComponent } from './add-category/add-category.component';
import { AddProductComponent } from './add-product/add-product.component';
import { RoomComponent } from './room-details/room.component';
import { SessionNote } from './common/constants/sessionNote.constants';
import { DoctorAllAppointmentsComponent } from './doctor-all-appointments/doctor-all-appointments.component';
import { RoomRegistrationComponent } from './room-registration/room-registration.component';
import { CrmDetailsComponent } from './crm-details/crm-details.component';

const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        component: LoginComponent,
        data: { title: 'Login', titleI18n: 'login' },
      },
    ],
  },
  {
    path: 'dashboard',
    component: HeaderLayoutComponent,
    children: [
      {
        path: '',
        component: RoleDashboardComponent,
        data: {
          title: 'RoleDashboardComponent',
          titleI18n: 'RoleDashboardComponent',
        },
        // canActivate: [AuthGuard]
      },
    ],
  },
  {
    path: 'admin',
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
        data: {
          title: 'Organisation Registration',
          titleI18n: 'organisation registration',
        },
      },
      {
        path: 'clinic',
        loadChildren: () =>
          import('./clinic-module/clinic-routing.module').then(
            (m) => m.ClinicRoutingModule
          ),
        // component: ClinicComponent,
        // data: { title: 'Clinic', titleI18n: 'clinic' },
      },
      // {
      //   path: 'clinic-registration',
      //   component: ClinicRegistrationComponent,
      //   data: { title: 'Clinic Registration', titleI18n: 'clinic registration' },
      // },

      // {
      //   path: 'room-registration',
      //   component: RoomRegistrationComponent,
      //   data: { title: 'Room Registration', titleI18n: 'room registration' },
      // },
      {
        path: 'family',
        component: FamilyComponent,
        data: { title: 'Family', titleI18n: 'family' },
      },
      {
        path: 'patient-registration',
        component: PatientRegistrationComponent,
        data: {
          title: 'patient-registration',
          titleI18n: 'Patient Registration',
        },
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
        data: {
          title: 'Doctor Registration',
          titleI18n: 'doctor registration',
        },
      },
      {
        path: 'doctor-practice-details',
        component: DoctorPracticeDetailsComponent,
        data: {
          title: 'Doctor Practice Details',
          titleI18n: 'doctor practice details',
        },
      },
      {
        path: 'add-patient-appointments',
        component: AddPatientAppointmentsComponent,
        data: {
          title: 'Add-Patient-Appointments',
          titleI18n: 'Add-Patient-Appointments',
        },
      },
      {
        path: 'patient-appointments',
        component: PatientAppointmentsComponent,
        data: {
          title: 'Patient Appointments',
          titleI18n: 'Patient Appointments',
        },
      },
      {
        path: 'patient-files-upload',
        component: PatientFilesUploadComponent,
        data: {
          title: 'Patient Files Upload',
          titleI18n: 'Patient Files Upload',
        },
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
        path: 'add-consent-forms',
        component: AddConsentFormsComponent,
        data: { title: 'Add Consent Forms', titleI18n: 'Add Consent Forms' },
      },
      {
        path: 'consent-forms',
        component: ConsentFormsComponent,
        data: { title: 'Consent Forms', titleI18n: 'Consent Forms' },
      },
      {
        path: 'add-package',
        component: AddPackageComponent,
        data: { title: 'Add Package', titleI18n: 'Add Package' },
      },
      {
        path: 'history',
        component: HistoryComponent,
        data: { title: 'History', titleI18n: 'History' },
      },
      {
        path: 'visit-reason',
        component: VisitreasonComponent,
        data: { title: 'Reason For Visit', titleI18n: 'Reason For Visit' },
      },
      {
        path: 'patient-past-history',
        component: PatientpasthistoryComponent,
        data: {
          title: 'Patient Past History',
          titleI18n: 'Patient Past History',
        },
      },
      {
        path: 'prenatal-history',
        component: PrenatalhistoryComponent,
        data: { title: 'Prenatal History', titleI18n: 'Prenatal History' },
      },
      {
        path: 'patient-birth-history',
        component: PatientBirthHistoryComponent,
        data: { title: 'Birth History', titleI18n: 'Birth History' },
      },
      {
        path: 'developmental-history',
        component: PatientDevelopmentalHistoryComponent,
        data: {
          title: 'Developmental History',
          titleI18n: 'Developmental History',
        },
      },
      {
        path: 'speech-development-history',
        component: SpeechDevelopmentHistoryComponent,
        data: {
          title: 'Speech Development History',
          titleI18n: 'Speech Development History',
        },
      },
      {
        path: 'social-history',
        component: SocialhistoryComponent,
        data: { title: 'Social History', titleI18n: 'Social History' },
      },
      {
        path: 'medical-history',
        component: MedicalhistoryComponent,
        data: { title: 'Medical History', titleI18n: 'Medical History' },
      },
      {
        path: 'family-history',
        component: FamilyhistoryComponent,
        data: { title: 'Family History', titleI18n: 'Family History' },
      },
      {
        path: 'education-history',
        component: EducationhistoryComponent,
        data: { title: 'Education History', titleI18n: 'Education History' },
      },
      {
        path: 'stuttering-history',
        component: StutteringhistoryComponent,
        data: { title: 'Stuttering History', titleI18n: 'Stuttering History' },
      },
      {
        path: 'patient-examination',
        component: PatientExaminationComponent,
        data: {
          title: 'Patient Examination',
          titleI18n: 'Patient Examination',
        },
      },
      {
        path: 'Vitals-Exam',
        component: VitalsExamComponent,
        data: { title: 'Vitals Exam', titleI18n: 'Vitals Exam' },
      },
      {
        path: 'General-Exam',
        component: GeneralExamComponent,
        data: { title: 'General Exam', titleI18n: 'General Exam' },
      },
      {
        path: 'Systemic-Exam',
        component: SystemicExamComponent,
        data: { title: 'Systemic Exam', titleI18n: 'Systemic Exam' },
      },
      {
        path: 'ProgmaticSkills-Exam',
        component: ProgmaticSkillsExamComponent,
        data: {
          title: 'Progmatic Skills Exam',
          titleI18n: 'Progmatic Skills Exam',
        },
      },
      {
        path: 'STArticulationSpeechIntelligibility-Exam',
        component: STArticulationSpeechIntelligibilityExamComponent,
        data: {
          title: 'ST-ArticulationSpeechIntelligibility-Exam',
          titleI18n: 'ST-ArticulationSpeechIntelligibility-Exam',
        },
      },
      {
        path: 'STArticulationVoice-Exam',
        component: STArticulationVoiceExamComponent,
        data: {
          title: 'ST-ArticulationVoice-Exam',
          titleI18n: 'ST-ArticulationVoice-Exam',
        },
      },
      {
        path: 'CognitivePrerequites-Exam',
        component: CognitivePrerequitesComponent,
        data: {
          title: 'Cognitive Prerequites',
          titleI18n: 'Cognitive Prerequites',
        },
      },
      {
        path: 'STVerbalCommunication-Exam',
        component: STVerbalCommunicationComponent,
        data: {
          title: 'ST-Verbal Communication',
          titleI18n: 'ST-Verbal Communication',
        },
      },
      {
        path: 'STNonverbalCommunication-Exam',
        component: STNonVerbalCommunicationComponent,
        data: {
          title: 'ST-Non Verbal Communication',
          titleI18n: 'ST-Non Verbal Communication',
        },
      },
      {
        path: 'OTHandFunctions-Exam',
        component: OTHandFunctionsComponent,
        data: {
          title: 'OT Hand Functions-Exam',
          titleI18n: 'OT Hand Functions-Exam',
        },
      },
      {
        path: 'OTNonEquilibriumCoordination-Exam',
        component: OTNonEquilibriumCoordinationExamComponent,
        data: {
          title: 'OT Non Equilibrium Coordination-Exam',
          titleI18n: 'OT Non Equilibrium Coordination-Exam',
        },
      },
      {
        path: 'OTEquilibriumCo-Ordination-Exam',
        component: OTEquilibriumCoOrdinationExamComponent,
        data: {
          title: 'OT Equilibrium Co-Ordination',
          titleI18n: ' OT Equilibrium Co-Ordination',
        },
      },
      {
        path: 'OTCognitionAndPerceptionSkills-Exam',
        component: OTCognitionAndPerceptionSkillsComponent,
        data: {
          title: 'OT Cognition And Perception Skills',
          titleI18n: 'OT Cognition And Perception Skills',
        },
      },
      {
        path: 'OTSensory-Exam',
        component: OTSensoryExamComponent,
        data: { title: 'OT Sensory Exam', titleI18n: 'OT Sensory Exam' },
      },
      {
        path: 'OTSensoryProfile-Exam',
        component: OTSensoryProfileComponent,
        data: {
          title: 'OT Sensory Profile Exam',
          titleI18n: 'OT Sensory Profile Exam',
        },
      },
      {
        path: 'OTAdditionalInfo-Exam',
        component: OTAdditionalInfoComponent,
        data: {
          title: 'OT Additional Info-Exam',
          titleI18n: 'OT Additional Info-Exam',
        },
      },
      {
        path: 'PTFunctionalAbilities-Exam',
        component: PTFunctionalAbilitiesComponent,
        data: {
          title: 'PT Functional Abilities',
          titleI18n: 'PT Functional Abilities',
        },
      },
      {
        path: 'PTFunctionalLimitations-Exam',
        component: PTFunctionalLimitationsComponent,
        data: {
          title: 'PT Functional Limitations',
          titleI18n: 'PT Functional Limitations',
        },
      },
      {
        path: 'PTPosturalSystemAlignment-Exam',
        component: PTPosturalSystemAlignmentComponent,
        data: {
          title: 'PT Postural System Alignment-Exam',
          titleI18n: 'PT Postural System Alignment-Exam',
        },
      },
      {
        path: 'PTPosturalSystemBOS-Exam',
        component: PTPosturalSystemBOSComponent,
        data: {
          title: 'PT Postural System BOS',
          titleI18n: 'PT Postural System BOS',
        },
      },
      {
        path: 'PTPosturalSystemCOM-Exam',
        component: PTPosturalSystemCOMComponent,
        data: {
          title: 'PT Postural System COM',
          titleI18n: 'PT Postural System COM',
        },
      },
      {
        path: 'PTAnticipatoryControl',
        component: PTAnticipatoryControlComponent,
        data: {
          title: 'PT Anticipatory Control',
          titleI18n: 'PT Anticipatory Control',
        },
      },
      {
        path: 'PTMovementSystemImpairment-Exam',
        component: PtMovementSystemImpairmentComponent,
        data: {
          title: 'PT Movement System Impairment',
          titleI18n: 'PT Movement System Impairment',
        },
      },
      {
        path: 'PTRangeSpeedofMovement-Exam',
        component: PTRangeSpeedOfMovementComponent,
        data: {
          title: 'PT Range & Speed Of Movement',
          titleI18n: 'PT Range & Speed Of Movement',
        },
      },
      {
        path: 'PTPosturalCounterbalance-Exam',
        component: PTPosturalCounterBalanceComponent,
        data: {
          title: 'PT Postural Counter Balance',
          titleI18n: 'PT Postural Counter Balance',
        },
      },
      {
        path: 'PTPosturalImpairments-Exam',
        component: PTPosturalImpairmentsComponent,
        data: {
          title: 'PT Postural Impairments',
          titleI18n: 'PT Postural Impairments',
        },
      },
      {
        path: 'PTMovementStrategies-Exam',
        component: PTMovementStrategiesComponent,
        data: {
          title: 'PT Movement Strategies',
          titleI18n: 'PT Movement Strategies',
        },
      },
      {
        path: 'PTMovementSystem-Exam',
        component: PTMovementSystemComponent,
        data: { title: 'PT Movement System', titleI18n: 'PT Movement System' },
      },
      {
        path: 'PTStabilityMobility-Exam',
        component: PTStabilityMobilityComponent,
        data: {
          title: 'PT Stability Mobility',
          titleI18n: 'PT Stability Mobility',
        },
      },
      {
        path: 'PTRegulatorySystem-Exam',
        component: PTRegulatorySystemComponent,
        data: {
          title: 'PT Regulatory System',
          titleI18n: 'PT Regulatory System',
        },
      },
      {
        path: 'PTNeurometerSystem-Exam',
        component: PTNeurometerSystemComponent,
        data: {
          title: 'PTNeurometer System',
          titleI18n: 'PTNeurometer System',
        },
      },
      {
        path: 'PTMusculoskeletalSystem-Exam',
        component: PTMusculoskeletalSystemComponent,
        data: {
          title: 'PT Musculoskeletal System',
          titleI18n: 'PT Musculoskeletal System',
        },
      },
      {
        path: 'PTSensorySystem-Exam',
        component: PTSensorySystemComponent,
        data: { title: 'PT Sensory System', titleI18n: 'PT Sensory System' },
      },
      {
        path: 'PTCognitiveSystem',
        component: PTCognitiveSystemComponent,
        data: {
          title: 'PT Cognitive System',
          titleI18n: 'PT Cognitive System',
        },
      },
      {
        path: 'NICHQVanderbiltADHDParentForm',
        component: NICHQVanderbiltADHDParentComponent,
        data: {
          title: 'NICHQ Vanderbilt ADHD Parent',
          titleI18n: 'NICHQ Vanderbilt ADHD Parent',
        },
      },
      {
        path: 'SequinFormBoardTest-Exam',
        component: SequinFormBoardTestComponent,
        data: {
          title: 'Sequin Form Board Test',
          titleI18n: 'Sequin Form Board Test',
        },
      },
      {
        path: 'ChildhoodAutismRatingScale-Exam',
        component: ChildhoodAutismRatingScaleComponent,
        data: {
          title: 'Childhood Autism Rating Scale',
          titleI18n: 'Childhood Autism Rating Scale',
        },
      },
      {
        path: 'VinelandSocialMaturityScale-Exam',
        component: VinelandSocialMaturityScaleComponent,
        data: {
          title: 'Vineland Social Maturity Scale',
          titleI18n: 'Vineland Social Maturity Scale',
        },
      },
      {
        path: 'GeselsDrawingTestofintelligence-Exam',
        component: GeselsDrawingTestOfIntelligenceComponent,
        data: {
          title: 'Gesels Drawing Test of intelligence',
          titleI18n: 'Gesels Drawing Test of intelligence',
        },
      },
      {
        path: 'MalinIntelligenceScaleforIndianChildren-Exam',
        component: MalinIntelligenceScaleForIndianChildrenComponent,
        data: {
          title: 'MalinIntelligence Scale for Indian Children',
          titleI18n: 'MalinIntelligence Scale for Indian Children',
        },
      },
      {
        path: 'DevelopmentalProfile3-Exam',
        component: DevelopmentalProfileComponent,
        data: {
          title: 'Developmental Profile',
          titleI18n: 'Developmental Profile',
        },
      },
      {
        path: 'ConnersParentRatingScale-Exam',
        component: ConnersParentRatingScaleComponent,
        data: {
          title: 'Conners Parent Rating Scale',
          titleI18n: 'Conners Parent Rating Scale',
        },
      },
      {
        path: 'ChildBehaviorChecklist-Exam',
        component: ChildBehaviorChecklistComponent,
        data: {
          title: 'Child Behavior Checklist',
          titleI18n: 'Child Behavior Checklist',
        },
      },
      {
        path: 'RavenStandardProgressiveMatrices-Exam',
        component: RavenStandardProgressiveMatricesComponent,
        data: {
          title: 'Raven Standard Progressive Matrices',
          titleI18n: 'Raven Standard Progressive Matrices',
        },
      },
      {
        path: 'Receptive Language Assessment-Exam',
        component: ReceptiveLanguageAssessmentComponent,
        data: {
          title: 'Receptive Language Assessment',
          titleI18n: 'Receptive Language Assessment',
        },
      },
      {
        path: 'ExpressiveLanguageAssessment-Exam',
        component: ExpressiveLanguageAssessmentComponent,
        data: {
          title: 'Expressive Language Assessment',
          titleI18n: 'Expressive Language Assessment',
        },
      },
      {
        path: 'StutteringAssessment-Exam',
        component: StutteringAssessmentComponent,
        data: {
          title: 'Stuttering Assessment',
          titleI18n: 'Stuttering Assessment',
        },
      },
      {
        path: 'SpecialEdassessment-Exam',
        component: SpecialEdAssessmentTwoYearsComponent,
        data: {
          title: 'Special Ed assessment -2 years',
          titleI18n: 'Special Ed assessment -2 years',
        },
      },
      {
        path: 'SpecialEdassessment57years',
        component: SpecialEdAssessmentSevenYearsComponent,
        data: {
          title: 'Special Ed assessment: 5-7 years',
          titleI18n: 'Special Ed assessment: 5-7 years',
        },
      },
      {
        path: 'SpecialEdassessment45years-Exam',
        component: SpecialEdAssessmentFourYearsComponent,
        data: {
          title: 'Special Ed assessment: 4-5 years',
          titleI18n: 'Special Ed assessment: 4-5 years',
        },
      },
      {
        path: 'SpecialEdassessment34years-Exam',
        component: SpecialEdAssessmentThreeFourYearsComponent,
        data: {
          title: 'Special Ed assessment: 3-4 years',
          titleI18n: 'Special Ed assessment: 3-4 years',
        },
      },
      {
        path: 'SpecialEdassessment3years-Exam',
        component: SpecialEdAssessmentThreeYearsComponent,
        data: {
          title: 'Special Ed assessment -3 years',
          titleI18n: 'Special Ed assessment -3 years',
        },
      },
      {
        path: 'ST-Oroperipheral-Exam',
        component: STOroperipheralExamComponent,
        data: {
          title: 'ST - Oroperipheral Exam',
          titleI18n: 'ST - Oroperipheral Exam',
        },
      },
      {
        path: 'patient-assessments',
        component: PatientAssessmentsComponent,
        data: {
          title: 'PatientAssessmentsComponent',
          titleI18n: 'PatientAssessmentsComponent',
        },
      },
      {
        path: 'CKAutism-Assessment',
        component: CKASAssessmentComponent,
        data: {
          title: 'CKASAssessmentComponent',
          titleI18n: 'CKASAssessmentComponent',
        },
      },
      {
        path: 'PHQ-Assessment',
        component: PHQ9AssessmentComponent,
        data: {
          title: 'PHQ9AssessmentComponent',
          titleI18n: 'PHQ9AssessmentComponent',
        },
      },
      {
        path: 'Developmental-Assessment',
        component: ContinuaKidsDevelopmentScreeningAssessmentComponent,
        data: {
          title: 'ContinuaKidsDevelopmentScreeningAssessmentComponent',
          titleI18n: 'ContinuaKidsDevelopmentScreeningAssessmentComponent',
        },
      },
      {
        path: 'HAM-Assessment',
        component: HamiltonAnxientyRatingScaleAssessmentComponent,
        data: {
          title: 'HamiltonAnxientyRatingScaleAssessmentComponent',
          titleI18n: 'HamiltonAnxientyRatingScaleAssessmentComponent',
        },
      },
      {
        path: 'HDR-Assessment',
        component: HamiltonDepressionRatingScaleAssessmentComponent,
        data: {
          title: 'HamiltonDepressionRatingScaleAssessmentComponent',
          titleI18n: 'HamiltonDepressionRatingScaleAssessmentComponent',
        },
      },
      {
        path: 'patient-profile',
        component: PatientProfileComponent,
        data: {
          title: 'PatientProfileComponent',
          titleI18n: 'PatientProfileComponent',
        },
      },
      {
        path: 'patient-sessionnote',
        component: PatientSessionnoteComponent,
        data: {
          title: 'PatientSessionnoteComponent',
          titleI18n: 'PatientSessionnoteComponent',
        },
      },
      {
        path: 'add-session-note',
        component: AddSessionNoteComponent,
        data: {
          title: 'AddSessionNoteComponent',
          titleI18n: 'AddSessionNoteComponent',
        },
      },
      {
        path: 'patient-files',
        component: PatientFilesUploadComponent,
        data: {
          title: 'PatientUploadFileComponent',
          titleI18n: 'PatientUploadFileComponent',
        },
      },
      {
        path: 'add-Provisional-diagnosis',
        component: AddProvisionalDiagnosisComponent,
        data: {
          title: 'AddProvisionalDiagnosisComponent',
          titleI18n: 'AddProvisionalDiagnosisComponent',
        },
      },
      {
        path: 'patient-review',
        component: PatientReviewComponent,
        data: {
          title: 'PatientReviewComponent',
          titleI18n: 'PatientReviewComponent',
        },
      },
      {
        path: 'appointments-details',
        component: AppointmentsDetailsComponent,
        data: {
          title: 'AppointmentsDetailsComponent',
          titleI18n: 'AppointmentsDetailsComponent',
        },
      },
      {
        path: 'doctor-appointment',
        component: DoctorAppointmentComponent,
        data: {
          title: 'DoctorAppointmentComponent',
          titleI18n: 'DoctorAppointmentComponent',
        },
      },
      {
        path: 'dashboard',
        component: RoleDashboardComponent,
        data: {
          title: 'RoleDashboardComponent',
          titleI18n: 'RoleDashboardComponent',
        },
      },
      {
        path: 'testcomp',
        component: TestcompComponent,
      },
    ],
  },
  {
    path: 'patient',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'patient-details',
        component: PatientComponent,
        data: { title: 'patient', titleI18n: 'Patient' },
      },
      {
        path: 'patient-registration',
        component: PatientRegistrationComponent,
        data: {
          title: 'patient-registration',
          titleI18n: 'Patient Registration',
        },
      },
      {
        path: 'add-patient-appointments',
        component: AddPatientAppointmentsComponent,
        data: {
          title: 'Add-Patient-Appointments',
          titleI18n: 'Add-Patient-Appointments',
        },
      },
      {
        path: 'add-credit',
        component: AddCreditComponent,
        data: { title: 'Add Credit', titleI18n: 'Add Credit' },
      },
      {
        path: 'patient-appointments',
        component: PatientAppointmentsComponent,
        data: {
          title: 'Patient Appointments',
          titleI18n: 'Patient Appointments',
        },
      },
      {
        path: 'patient-files-upload',
        component: PatientFilesUploadComponent,
        data: {
          title: 'Patient Files Upload',
          titleI18n: 'Patient Files Upload',
        },
      },
      {
        path: 'showpatient-files',
        component: ShowpatientFilesComponent,
        data: { title: 'Patient Files', titleI18n: 'Patient Files' },
      },
      {
        path: 'patient-credit',
        component: PatientCreditComponent,
        data: { title: 'Patient Credit', titleI18n: 'Patient Credit' },
      },
      {
        path: 'patient-past-history',
        component: PatientpasthistoryComponent,
        data: {
          title: 'Patient Past History',
          titleI18n: 'Patient Past History',
        },
      },
      {
        path: 'add-package',
        component: AddPackageComponent,
        data: { title: 'Add Package', titleI18n: 'Add Package' },
      },
      {
        path: 'prenatal-history',
        component: PrenatalhistoryComponent,
        data: { title: 'Prenatal History', titleI18n: 'Prenatal History' },
      },
      {
        path: 'patient-birth-history',
        component: PatientBirthHistoryComponent,
        data: { title: 'Birth History', titleI18n: 'Birth History' },
      },
      {
        path: 'add-consent-forms',
        component: AddConsentFormsComponent,
        data: { title: 'Add Consent Forms', titleI18n: 'Add Consent Forms' },
      },
      {
        path: 'consent-forms',
        component: ConsentFormsComponent,
        data: { title: 'Consent Forms', titleI18n: 'Consent Forms' },
      },
      {
        path: 'patient-examination',
        component: PatientExaminationComponent,
        data: {
          title: 'Patient Examination',
          titleI18n: 'Patient Examination',
        },
      },
      {
        path: 'patient-assessments',
        component: PatientAssessmentsComponent,
        data: {
          title: 'PatientAssessmentsComponent',
          titleI18n: 'PatientAssessmentsComponent',
        },
      },
      {
        path: 'patient-profile',
        component: PatientProfileComponent,
        data: {
          title: 'PatientProfileComponent',
          titleI18n: 'PatientProfileComponent',
        },
      },
      {
        path: 'patient-profile',
        component: PatientProfileComponent,
        data: {
          title: 'PatientProfileComponent',
          titleI18n: 'PatientProfileComponent',
        },
      },
      {
        path: 'patient-sessionnote',
        component: PatientSessionnoteComponent,
        data: {
          title: 'PatientSessionnoteComponent',
          titleI18n: 'PatientSessionnoteComponent',
        },
      },
      {
        path: 'add-session-note',
        component: AddSessionNoteComponent,
        data: {
          title: 'AddSessionNoteComponent',
          titleI18n: 'AddSessionNoteComponent',
        },
      },
      {
        path: 'patient-files',
        component: PatientFilesUploadComponent,
        data: {
          title: 'PatientUploadFileComponent',
          titleI18n: 'PatientUploadFileComponent',
        },
      },
      {
        path: 'add-Provisional-diagnosis',
        component: AddProvisionalDiagnosisComponent,
        data: {
          title: 'AddProvisionalDiagnosisComponent',
          titleI18n: 'AddProvisionalDiagnosisComponent',
        },
      },
      {
        path: 'patient-review',
        component: PatientReviewComponent,
        data: {
          title: 'PatientReviewComponent',
          titleI18n: 'PatientReviewComponent',
        },
      },
    ],
  },
  {
    path: 'doctor',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'doctor-appointment-dashboard',
        // component: DoctorAppointmentDashboardComponent,
        component: DoctorAllAppointmentsComponent,
        // component: DoctorAppointmentComponent,
        // component: AppointmentsDetailsComponent,
        data: {
          title: 'doctor-appointment-dashboard',
          titleI18n: 'Doctor Appointment Dashboard',
        },
      },
      {
        path: 'doctor-appointments-details',
        component: DoctorAppointmentDashboardComponent,
        data: {
          title: 'doctor-appointments-details',
          titleI18n: 'Doctor Appointments Details',
        },
      },
      {
        path: 'history',
        component: HistoryComponent,
        data: { title: 'History', titleI18n: 'History' },
      },
      {
        path: 'visit-reason',
        component: VisitreasonComponent,
        data: { title: 'Reason For Visit', titleI18n: 'Reason For Visit' },
      },
      {
        path: 'patient-examination',
        component: PatientExaminationComponent,
        data: {
          title: 'Patient Examination',
          titleI18n: 'Patient Examination',
        },
      },
      {
        path: 'patient-assessments',
        component: PatientAssessmentsComponent,
        data: {
          title: 'PatientAssessmentsComponent',
          titleI18n: 'PatientAssessmentsComponent',
        },
      },
      {
        path: 'patient-files-upload',
        component: PatientFilesUploadComponent,
        data: {
          title: 'Patient Files Upload',
          titleI18n: 'Patient Files Upload',
        },
      },
      {
        path: 'add-session-note',
        component: AddSessionNoteComponent,
        data: {
          title: 'AddSessionNoteComponent',
          titleI18n: 'AddSessionNoteComponent',
        },
      },
      {
        path: 'patient-files',
        component: PatientFilesUploadComponent,
        data: {
          title: 'PatientUploadFileComponent',
          titleI18n: 'PatientUploadFileComponent',
        },
      },
      {
        path: 'add-Provisional-diagnosis',
        component: AddProvisionalDiagnosisComponent,
        data: {
          title: 'AddProvisionalDiagnosisComponent',
          titleI18n: 'AddProvisionalDiagnosisComponent',
        },
      },
      {
        path: 'showpatient-files',
        component: ShowpatientFilesComponent,
        data: { title: 'Patient Files', titleI18n: 'Patient Files' },
      },
      {
        path: 'patient-past-history',
        component: PatientpasthistoryComponent,
        data: {
          title: 'Patient Past History',
          titleI18n: 'Patient Past History',
        },
      },
      {
        path: 'prenatal-history',
        component: PrenatalhistoryComponent,
        data: { title: 'Prenatal History', titleI18n: 'Prenatal History' },
      },
      {
        path: 'patient-birth-history',
        component: PatientBirthHistoryComponent,
        data: { title: 'Birth History', titleI18n: 'Birth History' },
      },
      {
        path: 'patient-sessionnote',
        component: PatientSessionnoteComponent,
        data: {
          title: 'PatientSessionnoteComponent',
          titleI18n: 'PatientSessionnoteComponent',
        },
      },
      {
        path: 'patient-review',
        component: PatientReviewComponent,
        data: {
          title: 'PatientReviewComponent',
          titleI18n: 'PatientReviewComponent',
        },
      },
    ],
  },
  {
    path: 'CRM',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'crm-details',
        component: CrmDetailsComponent,
        data: {
          title: 'crm details',
          titleI18n: 'crm details',
        },
      },
      // {
      //   path: 'patient-registration',
      //   component: PatientRegistrationComponent,
      //   data: {
      //     title: 'patient-registration',
      //     titleI18n: 'Patient Registration',
      //   },
      // },
      // {
      //   path: 'user-right',
      //   component: UserRightsDetailsComponent,
      //   // component: UserRightComponent,
      //   // component: UserDetailsComponent,
      //   data: {
      //     title: 'user-right',
      //     titleI18n: 'User Right',
      //   },
      // },
      // {
      //   path: 'add-user',
      //   component: AddUserComponent,
      //   data: {
      //     title: 'add-user',
      //     titleI18n: 'Add User',
      //   },
      // },
    ],
  },
  {
    path: 'ProductAndService',
    component: AdminLayoutComponent,
    children: [
      // {
      //   path: 'patient-registration',
      //   component: PatientRegistrationComponent,
      //   data: {
      //     title: 'patient-registration',
      //     titleI18n: 'Patient Registration',
      //   },
      // }
      {
        path: 'ProductAndServic',
        component: ProductAndServiceComponent,
        data: {
          title: 'Product & Service',
          titleI18n: 'Product & Service',
        }
      },
      // {
      //   path: 'categories',
      //   component: CategoriesComponent,
      //   data: {
      //     title: 'Categories',
      //     titleI18n: 'Categories',
      //   },
      // },
      // {
      //   path: 'services',
      //   component: ServicesComponent,
      //   data: {
      //     title: 'Services',
      //     titleI18n: 'Services',
      //   }
      // },
      {
        path: 'add-category',
        component: AddCategoryComponent,
        data: {
          title: 'Add Category',
          titleI18n: 'Add Category',
        }
      },
      {
        path: 'add-product',
        component: AddProductComponent,
        data: {
          title: 'Add Product',
          titleI18n: 'Add Product'
        }
      }
    ],
  },
  {
    path: 'doctor-appointment',
    component: HeaderLayoutComponent,
    children: [
      {
        path: '',
        component: DoctorAppointmentComponent,
        data: {
          title: 'DoctorAppointmentComponent',
          titleI18n: 'DoctorAppointmentComponent',
        },
      },
    ],
  },
  {
    path: 'master',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'organisation',
        component: OrganisationComponent,
        data: { title: 'organisation', titleI18n: 'organisation' },
      },
      {
        path: 'organisation-registration',
        component: OrganisationRegistrationComponent,
        data: { title: 'organisation registration', titleI18n: 'organisation registration' },
      },
      {
        path: 'clinic',
        component: ClinicComponent,
        data: { title: 'clinic', titleI18n: 'clinic' },
      },
      {
        path: 'clinic-registration',
        component: ClinicRegistrationComponent,
        data: { title: 'clinic registration', titleI18n: 'clinic registration' },
      },
      {
        path: 'room',
        component: RoomComponent,
        data: { title: 'room', titleI18n: 'room' },
      },
      {
        path: 'room-registration',
        component: RoomRegistrationComponent,
        data: { title: 'room-registration', titleI18n: 'room-registration' },
      },
      {
        path: 'patient',
        component: PatientComponent,
        data: { title: 'patient', titleI18n: 'patient' },
      },
      {
        path: 'doctor-details',
        component: DoctorDetailsComponent,
        data: { title: 'doctor-details', titleI18n: 'doctor-details' },
      },
      {
        path: 'doctor-registration',
        component: DoctorRegistrationComponent,
        data: { title: 'doctor registration', titleI18n: 'doctor registration' },
      },
      {
        path: 'doctor-practice-details',
        component: DoctorPracticeDetailsComponent,
        data: { title: 'doctor practice details', titleI18n: 'doctor practice details' },
      },
      {
        path: 'patient-appointments',
        component: PatientAppointmentsComponent,
        data: { title: 'patient-appointments', titleI18n: 'patient-appointments' },
      },
      {
        path: 'history',
        component: HistoryComponent,
        data: { title: 'Organisation', titleI18n: 'organisation' },
      },
      {
        path: 'patient-examination',
        component: PatientExaminationComponent,
        data: { title: 'examination', titleI18n: 'examination' },
      },
      {
        path: 'patient-assessments',
        component: PatientAssessmentsComponent,
        data: { title: 'assessments', titleI18n: 'assessments' },
      },
      {
        path: 'Patient-sessionnote',
        component: AddSessionNoteComponent,
        data: { title: 'session-notes', titleI18n: 'session-notes' },
      },
      {
        path: 'doctor-appointment',
        component: AppointmentsDetailsComponent,
        data: { title: 'doctor-appointment', titleI18n: 'doctor-appointment' },
      },
      {
        path: 'dashboard',
        component: RoleDashboardComponent,
        data: { title: 'dashboard', titleI18n: 'dashboard' },
      },
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})

export class AppRoutingModule {}
