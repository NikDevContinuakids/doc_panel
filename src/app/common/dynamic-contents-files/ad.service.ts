import { resolveSanitizationFn } from '@angular/compiler/src/render3/view/template';
import { Injectable } from '@angular/core';
import { AddCategoryComponent } from 'src/app/add-category/add-category.component';
import { AddInventoryQuantityComponent } from 'src/app/add-inventory-quantity/add-inventory-quantity.component';
import { AddInventoryComponent } from 'src/app/add-inventory/add-inventory.component';
import { AddProductCategoryComponent } from 'src/app/add-product-category/add-product-category.component';
import { AddProductPackageComponent } from 'src/app/add-product-package/add-product-package.component';
import { AddProductComponent } from 'src/app/add-product/add-product.component';
import { AddPromotionComponent } from 'src/app/add-promotion/add-promotion.component';
import { AddServiceComponent } from 'src/app/add-service/add-service.component';
import { AdhdComponent } from 'src/app/adhd/adhd.component';
import { CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent } from 'src/app/center-for-epidemiological-studies-depression-scale-for-children/center-for-epidemiological-studies-depression-scale-for-children.component';
import { ChildBehaviorChecklistComponent } from 'src/app/child-behavior-checklist/child-behavior-checklist.component';
import { ChildhoodAutismRatingScaleComponent } from 'src/app/childhood-autism-rating-scale/childhood-autism-rating-scale.component';
import { CkAutismScreeningComponent } from 'src/app/ck-autism-screening/ck-autism-screening.component';
import { CognitivePrerequitesComponent } from 'src/app/cognitive-prerequites/cognitive-prerequites.component';
import { ConnersParentRatingScaleComponent } from 'src/app/conners-parent-rating-scale/conners-parent-rating-scale.component';
import { ContinuaKidsDevelopmentScreeningAssessmentComponent } from 'src/app/continua-kids-development-screening-assessment/continua-kids-development-screening-assessment.component';
import { DeductInventoryQuantityComponent } from 'src/app/deduct-inventory-quantity/deduct-inventory-quantity.component';
import { DevelopmentalProfileComponent } from 'src/app/developmental-profile/developmental-profile.component';
import { DiagnosticFormulationsComponent } from 'src/app/diagnostic-formulations/diagnostic-formulations.component';
import { DSMVCriteriaForADHDComponent } from 'src/app/dsm-v-criteria-for-adhd/dsm-v-criteria-for-adhd.component';
import { DSMVCriteriaForASDComponent } from 'src/app/dsm-v-criteria-for-asd/dsm-v-criteria-for-asd.component';
import { DSMVCriteriaComponent } from 'src/app/dsm-v-criteria/dsm-v-criteria.component';
import { EducationhistoryComponent } from 'src/app/educationhistory/educationhistory.component';
import { ExpressiveLanguageAssessmentComponent } from 'src/app/expressive-language-assessment/expressive-language-assessment.component';
import { FamilyhistoryComponent } from 'src/app/familyhistory/familyhistory.component';
import { GeneralExamComponent } from 'src/app/general-exam/general-exam.component';
import { GeselsDrawingTestOfIntelligenceComponent } from 'src/app/gesels-drawing-test-of-intelligence/gesels-drawing-test-of-intelligence.component';
import { HamiltonAnxientyRatingScaleAssessmentComponent } from 'src/app/hamilton-anxienty-rating-scale-assessment/hamilton-anxienty-rating-scale-assessment.component';
import { HamiltonDepressionRatingScaleAssessmentComponent } from 'src/app/hamilton-depression-rating-scale-assessment/hamilton-depression-rating-scale-assessment.component';
import { HouseTreePersonTestComponent } from 'src/app/house-tree-person-test/house-tree-person-test.component';
import { HumanFormDrawingTestComponent } from 'src/app/human-form-drawing-test/human-form-drawing-test.component';
import { IndianScaleForAssessmentOfAutismComponent } from 'src/app/indian-scale-for-assessment-of-autism/indian-scale-for-assessment-of-autism.component';
import { LanguageExposureFormComponent } from 'src/app/language-exposure-form/language-exposure-form.component';
import { MalinIntelligenceScaleForIndianChildrenComponent } from 'src/app/malin-intelligence-scale-for-indian-children/malin-intelligence-scale-for-indian-children.component';
import { MedicalhistoryComponent } from 'src/app/medicalhistory/medicalhistory.component';
import { NICHQVanderbiltADHDParentComponent } from 'src/app/nichq-vanderbilt-adhd-parent/nichq-vanderbilt-adhd-parent.component';
import { OTAdditionalInfoComponent } from 'src/app/otadditional-info/otadditional-info.component';
import { OTCognitionAndPerceptionSkillsComponent } from 'src/app/otcognition-and-perception-skills/otcognition-and-perception-skills.component';
import { OTEquilibriumCoOrdinationExamComponent } from 'src/app/otequilibrium-co-ordination-exam/otequilibrium-co-ordination-exam.component';
import { OTHandFunctionsComponent } from 'src/app/othand-functions/othand-functions.component';
import { OTNonEquilibriumCoordinationExamComponent } from 'src/app/otnon-equilibrium-coordination-exam/otnon-equilibrium-coordination-exam.component';
import { OTSensoryExamComponent } from 'src/app/otsensory-exam/otsensory-exam.component';
import { OTSensoryProfileComponent } from 'src/app/otsensory-profile/otsensory-profile.component';
import { ParentConcernFormComponent } from 'src/app/parent-concern-form/parent-concern-form.component';
import { ParentsQuestionCkfuScaleComponent } from 'src/app/parents-question-ckfu-scale/parents-question-ckfu-scale.component';
import { PatientBirthHistoryComponent } from 'src/app/patient-birth-history/patient-birth-history.component';
import { PatientDevelopmentalHistoryComponent } from 'src/app/patient-developmental-history/patient-developmental-history.component';
import { PatientFilesUploadComponent } from 'src/app/patient-files-upload/patient-files-upload.component';
import { PatientpasthistoryComponent } from 'src/app/patientpasthistory/patientpasthistory.component';
import { PerceptualAndVisualMotorAbilityComponent } from 'src/app/perceptual-and-visual-motor-ability/perceptual-and-visual-motor-ability.component';
import { PHQ9AssessmentComponent } from 'src/app/phq9-assessment/phq9-assessment.component';
import { PrenatalhistoryComponent } from 'src/app/prenatalhistory/prenatalhistory.component';
import { ProductPackageEditComponent } from 'src/app/product-package-edit/product-package-edit.component';
import { ProgmaticSkillsExamComponent } from 'src/app/progmatic-skills-exam/progmatic-skills-exam.component';
import { ProvisionalDiagnosisFormComponent } from 'src/app/provisional-diagnosis-form/provisional-diagnosis-form.component';
import { PTCognitiveSystemComponent } from 'src/app/pt-cognitive-system/pt-cognitive-system.component';
import { PTMovementStrategiesComponent } from 'src/app/pt-movement-strategies/pt-movement-strategies.component';
import { PtMovementSystemImpairmentComponent } from 'src/app/pt-movement-system-impairment/pt-movement-system-impairment.component';
import { PTMovementSystemComponent } from 'src/app/pt-movement-system/pt-movement-system.component';
import { PTMusculoskeletalSystemComponent } from 'src/app/pt-musculoskeletal-system/pt-musculoskeletal-system.component';
import { PTNeurometerSystemComponent } from 'src/app/pt-neurometer-system/pt-neurometer-system.component';
import { PTPosturalCounterBalanceComponent } from 'src/app/pt-postural-counter-balance/pt-postural-counter-balance.component';
import { PTPosturalImpairmentsComponent } from 'src/app/pt-postural-impairments/pt-postural-impairments.component';
import { PTRangeSpeedOfMovementComponent } from 'src/app/pt-range-speed-of-movement/pt-range-speed-of-movement.component';
import { PTRegulatorySystemComponent } from 'src/app/pt-regulatory-system/pt-regulatory-system.component';
import { PTSensorySystemComponent } from 'src/app/pt-sensory-system/pt-sensory-system.component';
import { PTStabilityMobilityComponent } from 'src/app/pt-stability-mobility/pt-stability-mobility.component';
import { PTAnticipatoryControlComponent } from 'src/app/ptanticipatory-control/ptanticipatory-control.component';
import { PTFunctionalAbilitiesComponent } from 'src/app/ptfunctional-abilities/ptfunctional-abilities.component';
import { PTFunctionalLimitationsComponent } from 'src/app/ptfunctional-limitations/ptfunctional-limitations.component';
import { PTPosturalSystemAlignmentComponent } from 'src/app/ptpostural-system-alignment/ptpostural-system-alignment.component';
import { PTPosturalSystemBOSComponent } from 'src/app/ptpostural-system-bos/ptpostural-system-bos.component';
import { PTPosturalSystemCOMComponent } from 'src/app/ptpostural-system-com/ptpostural-system-com.component';
import { RavenStandardProgressiveMatricesComponent } from 'src/app/raven-standard-progressive-matrices/raven-standard-progressive-matrices.component';
import { ReceptiveLanguageAssessmentComponent } from 'src/app/receptive-language-assessment/receptive-language-assessment.component';
import { ScreenForChildAnxietyRelatedDisordersComponent } from 'src/app/screen-for-child-anxiety-related-disorders/screen-for-child-anxiety-related-disorders.component';
import { SequinFormBoardTestComponent } from 'src/app/sequin-form-board-test/sequin-form-board-test.component';
import { SocialResponsivenessScaleTwoComponent } from 'src/app/social-responsiveness-scale-two/social-responsiveness-scale-two.component';
import { SocialhistoryComponent } from 'src/app/socialhistory/socialhistory.component';
import { SpecialEdAssessmentFourYearsComponent } from 'src/app/special-ed-assessment-four-years/special-ed-assessment-four-years.component';
import { SpecialEdAssessmentSevenYearsComponent } from 'src/app/special-ed-assessment-seven-years/special-ed-assessment-seven-years.component';
import { SpecialEdAssessmentThreeFourYearsComponent } from 'src/app/special-ed-assessment-three-four-years/special-ed-assessment-three-four-years.component';
import { SpecialEdAssessmentThreeYearsComponent } from 'src/app/special-ed-assessment-three-years/special-ed-assessment-three-years.component';
import { SpecialEdAssessmentTwoYearsComponent } from 'src/app/special-ed-assessment-two-years/special-ed-assessment-two-years.component';
import { SpeechDevelopmentHistoryComponent } from 'src/app/speech-development-history/speech-development-history.component';
import { STOroperipheralExamComponent } from 'src/app/st-oroperipheral-exam/st-oroperipheral-exam.component';
import { STArticulationSpeechIntelligibilityExamComponent } from 'src/app/starticulation-speech-intelligibility-exam/starticulation-speech-intelligibility-exam.component';
import { STArticulationVoiceExamComponent } from 'src/app/starticulation-voice-exam/starticulation-voice-exam.component';
import { STNonVerbalCommunicationComponent } from 'src/app/stnon-verbal-communication/stnon-verbal-communication.component';
import { StutteringAssessmentComponent } from 'src/app/stuttering-assessment/stuttering-assessment.component';
import { StutteringhistoryComponent } from 'src/app/stutteringhistory/stutteringhistory.component';
import { STVerbalCommunicationComponent } from 'src/app/stverbal-communication/stverbal-communication.component';
import { SystemicExamComponent } from 'src/app/systemic-exam/systemic-exam.component';
import { UserRightComponent } from 'src/app/user-right/user-right.component';
import { ViewVisitReasonComponent } from 'src/app/view-visit-reason/view-visit-reason.component';
import { VinelandSocialMaturityScaleComponent } from 'src/app/vineland-social-maturity-scale/vineland-social-maturity-scale.component';
import { VisitreasonComponent } from 'src/app/visitreason/visitreason.component';
import { VitalsExamComponent } from 'src/app/vitals-exam/vitals-exam.component';
import { WechslerIndividualAchievementTestComponent } from 'src/app/wechsler-individual-achievement-test/wechsler-individual-achievement-test.component';
import { AdItem } from './ad-item';

@Injectable()
export class AdService {
  getAds() {
    return [
      // History Component
      new AdItem(
        VisitreasonComponent,
        "Reason For Visit",
        {}
      ),
      new AdItem(
        ViewVisitReasonComponent,
        "data",
        {}
      ),
      new AdItem(
        PatientpasthistoryComponent,
        "Past History",
        {}
      ),
      new AdItem(
        PrenatalhistoryComponent,
        "Prenatal History",
        {}
      ),
      new AdItem(
        PatientBirthHistoryComponent,
        "Birth History",
        {}
      ),
      new AdItem(
        PatientDevelopmentalHistoryComponent,
        "Developmental History",
        {}
      ),
      new AdItem(
        SpeechDevelopmentHistoryComponent,
        "Speech Development History",
        {}
      ),
      new AdItem(
        SocialhistoryComponent,
        "Social History",
        {}
      ),
      new AdItem(
        MedicalhistoryComponent,
        "Medical History",
        {}
      ),
      new AdItem(
        FamilyhistoryComponent,
        "Family History",
        {}
      ),
      // new AdItem(
      //   SpeechTherapyComponent,
      //   "Speech Therapy",
      //   {}
      // ),
      // new AdItem(
      //   OtComponent,
      //   "OT",
      //   {}
      // ),
      // new AdItem(
      //   PtComponent,
      //   "PT",
      //   {}
      // ),
      // new AdItem(
      //   LanguageAssessmentComponent,
      //   "Language Assessment",
      //   {}
      // ),
      new AdItem(
        EducationhistoryComponent,
        "Education History",
        {}
      ),
      new AdItem(
        StutteringhistoryComponent,
        "Stuttering History",
        {}
      ),
      // Assessment Component
      new AdItem(
        PHQ9AssessmentComponent,
        "PHQ9",
        {}
      ),
      new AdItem(
        ContinuaKidsDevelopmentScreeningAssessmentComponent,
        "Continua Kids Developmental Screening",
        {}
      ),
      new AdItem(
        AdhdComponent,
        "CK ADHD Screening",
        {}
      ),
      new AdItem(
        HamiltonAnxientyRatingScaleAssessmentComponent,
        "Hamilton Anxiety Rating Scale (HAM-A)",
        {}
      ),
      new AdItem(
        HamiltonDepressionRatingScaleAssessmentComponent,
        "Hamilton Depression Rating Scale (HDRS)",
        {}
      ),
      new AdItem(
        CkAutismScreeningComponent,
        "CK Autism Screening",
        {}
      ),
      // Examination Component
      new AdItem(
        VitalsExamComponent,
        "Vitals",
        {}
      ),
      new AdItem(
        GeneralExamComponent,
        "General Exam",
        {}
      ),
      new AdItem(
        SystemicExamComponent,
        "Systemic Exam",
        {}
      ),
      new AdItem(
        DiagnosticFormulationsComponent,
        "Diagnostic Formulations",
        {}
      ),
      new AdItem(
        ProvisionalDiagnosisFormComponent,
        "Provisional Diagnosis",
        {}
      ),
      new AdItem(
        ParentConcernFormComponent,
        "Parent Concern",
        {}
      ),
      new AdItem(
        LanguageExposureFormComponent,
        "Language Exposure",
        {}
      ),
      new AdItem(
        STOroperipheralExamComponent,
        "ST - Oroperipheral Exam",
        {}
      ),
      new AdItem(
        ProgmaticSkillsExamComponent,
        "Progmatic Skills",
        {}
      ),
      new AdItem(
        STArticulationSpeechIntelligibilityExamComponent,
        "ST - Articulation - Speech Intelligibility",
        {}
      ),
      new AdItem(
        STArticulationVoiceExamComponent,
        "ST - Articulation - Voice",
        {}
      ),
      new AdItem(
        CognitivePrerequitesComponent,
        "Cognitive Prerequites",
        {}
      ),
      new AdItem(
        STVerbalCommunicationComponent,
        "ST - Verbal Communication",
        {}
      ),
      new AdItem(
        STNonVerbalCommunicationComponent,
        "ST - Non-verbal Communication",
        {}
      ),
      new AdItem(
        OTHandFunctionsComponent,
        "OT - Hand Functions",
        {}
      ),
      new AdItem(
        OTNonEquilibriumCoordinationExamComponent,
        "OT - Non-Equilibrium Co-Ordination Exam",
        {}
      ),
      new AdItem(
        OTEquilibriumCoOrdinationExamComponent,
        "OT - Equilibrium Co-Ordination Exam",
        {}
      ),
      new AdItem(
        OTCognitionAndPerceptionSkillsComponent,
        "OT - Cognition And Perception Skills",
        {}
      ),
      new AdItem(
        OTSensoryExamComponent,
        "OT - Sensory Exam",
        {}
      ),
      new AdItem(
        OTSensoryProfileComponent,
        "OT - Sensory Profile",
        {}
      ),
      new AdItem(
        OTAdditionalInfoComponent,
        "OT - Additional Info",
        {}
      ),
      new AdItem(
        PTFunctionalAbilitiesComponent,
        "PT - Functional Abilities",
        {}
      ),
      new AdItem(
        PTFunctionalLimitationsComponent,
        "PT - Functional Limitations",
        {}
      ),
      new AdItem(
        PTPosturalSystemAlignmentComponent,
        "PT - Postural System Alignment",
        {}
      ),
      new AdItem(
        PTPosturalSystemBOSComponent,
        "PT - Postural System BOS",
        {}
      ),
      new AdItem(
        PTPosturalSystemCOMComponent,
        "PT - Postural System COM",
        {}
      ),
      new AdItem(
        PTAnticipatoryControlComponent,
        "PT - Anticipatory Control",
        {}
      ),
      new AdItem(
        PTPosturalCounterBalanceComponent,
        "PT - Postural Counterbalance",
        {}
      ),
      new AdItem(
        PTPosturalImpairmentsComponent,
        "PT - Postural Impairments",
        {}
      ),
      new AdItem(
        PTMovementSystemComponent,
        "PT - Movement System",
        {}
      ),
      new AdItem(
        PTMovementStrategiesComponent,
        "PT - Movement Strategies",
        {}
      ),
      new AdItem(
        PTRangeSpeedOfMovementComponent,
        "PT - Range & Speed of Movement",
        {}
      ),
      new AdItem(
        PTStabilityMobilityComponent,
        "PT - Stability & Mobility",
        {}
      ),
      new AdItem(
        PtMovementSystemImpairmentComponent,
        "PT - Movement System Impairment",
        {}
      ),
      new AdItem(
        PTRegulatorySystemComponent,
        "PT - Regulatory System",
        {}
      ),
      new AdItem(
        PTNeurometerSystemComponent,
        "PT - Neurometer System",
        {}
      ),
      new AdItem(
        PTMusculoskeletalSystemComponent,
        "PT - Musculoskeletal System",
        {}
      ),
      new AdItem(
        PTSensorySystemComponent,
        "PT - Sensory System",
        {}
      ),
      new AdItem(
        PTCognitiveSystemComponent,
        "PT - Cognitive System",
        {}
      ),
      new AdItem(
        NICHQVanderbiltADHDParentComponent,
        "NICHQ Vanderbilt ADHD Parent Form",
        {}
      ),
      new AdItem(
        SequinFormBoardTestComponent,
        "Sequin Form Board Test (SFBT)",
        {}
      ),
      new AdItem(
        ChildhoodAutismRatingScaleComponent,
        "Childhood Autism Rating Scale (CARS)",
        {}
      ),
      new AdItem(
        ParentsQuestionCkfuScaleComponent,
        "Parents Question CFKU Scale",
        {}
      ),
      new AdItem(
        SocialResponsivenessScaleTwoComponent,
        "Social responsiveness Scale-2(SRS-2)",
        {}
      ),
      new AdItem(
        DSMVCriteriaComponent,
        "DSM-V Criteria",
        {}
      ),
      new AdItem(
        ScreenForChildAnxietyRelatedDisordersComponent,
        "Screen For Child Anxiety Related Disorders",
        {}
      ),
      new AdItem(
        CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent,
        "Center for Epidemiological Studies Depression Scale for Children",
        {}
      ),
      new AdItem(
        DSMVCriteriaForADHDComponent,
        "DSM-V Criteria for Attention Deficit Hyperactivity Disorder",
        {}
      ),
      new AdItem(
        DSMVCriteriaForASDComponent,
        "DSM-V Criteria for Autism Spectrum Disorder",
        {}
      ),
      // new AdItem(
      //   ParentsQuestionCkfuScaleComponent,
      //   "Center for Epidemiological Studies Depression Scale for Children",
      //   {}
      // ),
      new AdItem(
        VinelandSocialMaturityScaleComponent,
        "Vineland Social Maturity Scale (VSMS)",
        {}
      ),
      // new AdItem(
      //   DSMVCriteriaForASDComponent,
      //   "Vineland Social Maturity Scale (VSMS)",
      //   {}
      // ),
    
      // new AdItem(
      //   DSMVCriteriaForADHDComponent,
      //   "Gesels Drawing Test of intelligence (GDT)",
      //   {}
      // ),
      new AdItem(
        GeselsDrawingTestOfIntelligenceComponent,
        "Gesels Drawing Test of intelligence (GDT)",
        {}
      ),
      new AdItem(
        MalinIntelligenceScaleForIndianChildrenComponent,
        "Malin Intelligence Scale for Indian Children (MISIC)",
        {}
      ),
      new AdItem(
        DevelopmentalProfileComponent,
        "Developmental Profile 3",
        {}
      ),
      new AdItem(
        ChildBehaviorChecklistComponent,
        "Child Behavior Checklist (CBCL)",
        {}
      ),
      
      new AdItem(
        ConnersParentRatingScaleComponent,
        "Conners Parent Rating Scale (ADHD)",
        {}
      ),
      new AdItem(
        RavenStandardProgressiveMatricesComponent,
        "Raven Standard Progressive Matrices (RSPM)",
        {}
      ),
      new AdItem(
        ReceptiveLanguageAssessmentComponent,
        "Receptive Language Assessment",
        {}
      ),
      new AdItem(
        ExpressiveLanguageAssessmentComponent,
        "Expressive Language Assessment",
        {}
      ),
      new AdItem(
        SpecialEdAssessmentTwoYearsComponent,
        "Special Ed assessment -2 years",
        {}
      ),
      new AdItem(
        SpecialEdAssessmentThreeYearsComponent,
        "Special Ed assessment -3 years",
        {}
      ),
      new AdItem(
        SpecialEdAssessmentThreeFourYearsComponent,
        "Special Ed assessment: 3-4 years",
        {}
      ),
      new AdItem(
        SpecialEdAssessmentFourYearsComponent,
        "Special Ed assessment: 4-5 years",
        {}
      ),
      new AdItem(
        SpecialEdAssessmentSevenYearsComponent,
        "Special Ed assessment: 5-7 years",
        {}
      ),
      new AdItem(
        StutteringAssessmentComponent,
        "Stuttering Assessment",
        {}
      ),
      new AdItem(
        IndianScaleForAssessmentOfAutismComponent,
        "Indian Scale for Assessment of Autism",
        {}
      ),
      new AdItem(
        PerceptualAndVisualMotorAbilityComponent,
        "PERCEPTUAL AND VISUAL MOTOR ABILITY",
        {}
      ),
      new AdItem(
        WechslerIndividualAchievementTestComponent,
        "WECHSLER INDIVIDUAL ACHIEVEMENT TEST - THIRD EDITION (WIAT-III)",
        {}
      ),
      new AdItem(
        HumanFormDrawingTestComponent,
        "Human Form Drawing test (HFDT)",
        {}
      ),
      new AdItem(
        HouseTreePersonTestComponent,
        "House-Tree Person test (HTP)",
        {}
      ),
      new AdItem(
        AddCategoryComponent,
        "Category",
        {}
      ),
      new AdItem(
        AddServiceComponent,
        "Service",
        {}
      ),
      new AdItem(
        AddProductComponent,
        "Product",
        {}
      ),
      new AdItem(
        AddPromotionComponent,
        "Promotion",
        {}
      ),
      new AdItem(
        AddProductPackageComponent,
        "Add Package",
        {}
      ),

      new AdItem(
        ProductPackageEditComponent,
        "Edit Package",
        {}
      ),
      new AdItem(
        AddInventoryComponent,
        "Add Inventory",
        {}
      ),
      new AdItem(
        AddInventoryQuantityComponent,
        "Add Quantity",
        {}
      ),
      new AdItem(
        DeductInventoryQuantityComponent,
        "Deduct Quantity",
        {}
      ),

      new AdItem(
        PatientFilesUploadComponent,
        "Patient File Upload",
        {}
      ),
      new AdItem(
        AddProductCategoryComponent,
        "Product Category",
        {}
      ),
      new AdItem(
        AddProductCategoryComponent,
        "Patient Information",
        {}
      ),
      // new AdItem(
      //   UserRightComponent,
      //   "User Rights",
      //   {}
      // )
    ];
  }
}
