import { Injectable } from '@angular/core';
import { HistoryConstants } from '../constants/history.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class historyService {
  constructor(private apiService: ApiService) {}

  public gethistorycards(): any {
    return this.apiService.get(HistoryConstants.API.gethistorycards);
  }
  public adminReport(data): any {
    return this.apiService.post(HistoryConstants.API.adminReport,data);
  }
  public publishReport(data): any {
    return this.apiService.post(HistoryConstants.API.publishReport,data);
  }
  public editVisitReasonForm(data:any): any {
    return this.apiService.post(HistoryConstants.API.getVisitReasonForm,data);
  }
  public viewVisitReasonForm(data:any): any {
    return this.apiService.post(HistoryConstants.API.viewVisitReasonForm,data);
  }
  public stutteringhistoryReport(data:any): any {
    return this.apiService.post(HistoryConstants.API.stutteringhistoryReport,data);
  }
  public HistoryReport(data:any): any {
    return this.apiService.post(HistoryConstants.API.HistoryReport,data);
  }
  public SpeechTherapy(data:any): any {
    return this.apiService.post(HistoryConstants.API.SpeechTherapy,data);
  }
  public OccupationalTherapy(data:any): any {
    return this.apiService.post(HistoryConstants.API.OccupationalTherapy,data);
  }
  public PhysicalTherapy1(data:any): any {
    return this.apiService.post(HistoryConstants.API.PhysicalTherapy1,data);
  }
  public PhysicalTherapy2(data:any): any {
    return this.apiService.post(HistoryConstants.API.PhysicalTherapy2,data);
  }
  public SpecialEducation(data:any): any {
    return this.apiService.post(HistoryConstants.API.SpecialEducation,data);
  }
  public LanguageAssessment1(data:any): any {
    return this.apiService.post(HistoryConstants.API.LanguageAssessment1,data);
  }
  public LanguageAssessment2(data:any): any {
    return this.apiService.post(HistoryConstants.API.LanguageAssessment2,data);
  }
  public Examination1(data:any): any {
    return this.apiService.post(HistoryConstants.API.Examination1,data);
  }
  public Examination2(data:any): any {
    return this.apiService.post(HistoryConstants.API.Examination2,data);
  }
  public getVisitReasonForm(): any {
    return this.apiService.get(HistoryConstants.API.getVisitReasonForm);
  }
  public getPastHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPastHistoryForm,data);
  }
  public viewPastHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPastHistoryForm,data);
  }
  public getPrenatalHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPrenatalHistoryForm,data);
  }
  public viewPrenatalHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPrenatalHistoryForm,data);
  }
 
  public getPatientBirthHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPatientBirthHistoryForm,data);
  }
  public viewPatientBirthHistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPatientBirthHistoryForm,data);
  }
  public getDevelopmentalHistoryForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getDevelopmentalHistoryForm,data
    );
  }
  public viewDevelopmentalHistoryForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewDevelopmentalHistoryForm,data
    );
  }
  public getSpeechDevelopmentHistoryForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpeechDevelopmentHistoryForm,data
    );
  }
  public viewSpeechDevelopmentHistoryForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpeechDevelopmentHistoryForm,data
    );
  }
  public getsocialhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getsocialhistoryForm,data);
  }
  public viewsocialhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewsocialhistoryForm,data);
  }
  public getmedicalhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getmedicalhistoryForm,data);
  }
  public viewmedicalhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewmedicalhistoryForm,data);
  }
  public getfamilyhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getfamilyhistoryForm,data);
  }
  public viewfamilyhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewfamilyhistoryForm,data);
  }
  public geteducationhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.geteducationhistoryForm,data);
  }
  public vieweducationhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.vieweducationhistoryForm,data);
  }
  public getstutteringhistoryForm(data): any {
    return this.apiService.post(HistoryConstants.API.getstutteringhistoryForm,data);
  }
  public submitCKDevelopmental(data): any {
    return this.apiService.post(HistoryConstants.API.submitCKDevelopmental,data);
  }

  public viewGrossMotorForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewGrossMotorForm,data);
  }
  public viewFineMotorForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewFineMotorForm,data);
  }
  public viewSelfHelpForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewSelfHelpForm,data);
  }
  public viewProblemSolvingForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewProblemSolvingForm,data);
  }
  public viewEmotionalForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewEmotionalForm,data);
  }
  public viewReceptiveForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewReceptiveForm,data);
  }
  public viewExpressiveLanguageForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewExpressiveLanguageForm,data);
  }
  public viewSocialSkillsForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewSocialSkillsForm,data);
  }
  public submitGrossMotorForm(data): any {
    return this.apiService.post(HistoryConstants.API.submitGrossMotorForm,data);
  }
  public submitCKFinemotor(data): any {
    return this.apiService.post(HistoryConstants.API.submitCKFinemotor,data);
  }
  public submitCKSelfHelp(data): any {
    return this.apiService.post(HistoryConstants.API.submitCKSelfHelp,data);
  }
  public submitCKProblemSolving(data): any {
    return this.apiService.post(HistoryConstants.API.submitCKProblemSolving,data);
  }
  public submitEmotionalForm(data): any {
    return this.apiService.post(HistoryConstants.API.submitEmotionalForm,data);
  }
  public submitReceptiveLanguageForm(data): any {
    return this.apiService.post(HistoryConstants.API.submitReceptiveLanguageForm,data);
  }
  public submitExpressiveLanguageForm(data): any {
    return this.apiService.post(HistoryConstants.API.submitExpressiveLanguageForm,data);
  }
  public submitSocialSkillsForm(data): any {
    return this.apiService.post(HistoryConstants.API.submitSocialSkillsForm,data);
  }
 
  


  public AddCollectionForm(): any {
    return this.apiService.get(HistoryConstants.API.AddCollectionForm);
  }
  public getSearchAdminReport(): any {
    return this.apiService.get(HistoryConstants.API.getSearchAdminReport);
  }

  public submitVisitReasonForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitVisitReasonForm,
      data
    );
  }
  public submitPastHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPastHistoryForm,
      data
    );
  }
  public submitPrenatalHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPrenatalHistoryForm,
      data
    );
  }
  public submitPatientBirthHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPatientBirthHistoryForm,
      data
    );
  }
  public submitDevelopmentalHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitDevelopmentalHistoryForm,
      data
    );
  }
  public submitSpeechDevelopmentHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSpeechDevelopmentHistoryForm,
      data
    );
  }
  public submitsocialhistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitsocialhistoryForm,
      data
    );
  }
  public submitmedicalhistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitmedicalhistoryForm,
      data
    );
  }
  public submitfamilyhistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitfamilyhistoryForm,
      data
    );
  }
  public submiteducationhistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submiteducationhistoryForm,
      data
    );
  }
  public getExaminationPage(): any {
    return this.apiService.get(HistoryConstants.API.getExaminationPage);
  }

  public getSpeechTherapyPage(): any {
    return this.apiService.get(HistoryConstants.API.getSpeechTherapyPage);
  }
  public getOTTherapyPage(): any {
    return this.apiService.get(HistoryConstants.API.getOTTherapyPage);
  }
  public getPTTherapyPage(): any {
    return this.apiService.get(HistoryConstants.API.getPTTherapyPage);
  }
  public getLanguagePage(): any {
    return this.apiService.get(HistoryConstants.API.getLanguagePage);
  }
  public getSpecialedPage(): any {
    return this.apiService.get(HistoryConstants.API.getSpecialedPage);
  }
  public getAssessmentPhycologyPage(): any {
    return this.apiService.get(HistoryConstants.API.getAssessmentPhycologyPage);
  }

  public getVitalsExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.getVitalsExamForm, data);
  }
  public viewVitalsExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewVitalsExamForm, data);
  }

  public getGeneralExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.getGeneralExamForm,data);
  }
  public viewGeneralExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewGeneralExamForm,data);
  }
  public getSystemicExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.getSystemicExamForm,data);
  }
  public viewSystemicExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewSystemicExamForm,data);
  }
  public getPragmaticSkillsForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPragmaticSkillsForm,data);
  }
  public getSTArticulationSpeechIntelligibilityForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSTArticulationSpeechIntelligibilityForm,data
    );
  }
  public viewSTArticulationSpeechIntelligibilityForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSTArticulationSpeechIntelligibilityForm,data
    );
  }
  public getAddSTArticulationVoiceForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getAddSTArticulationVoiceForm,data
    );
  }
  public viewSTArticulationVoiceForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSTArticulationVoiceForm,data
    );
  }
  public getCognitivePrerequitesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getCognitivePrerequitesForm,data
    );
  }
  public viewCognitivePrerequitesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewCognitivePrerequitesForm,data
    );
  }
  public getSTVerbalCommunicationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSTVerbalCommunicationForm,data
    );
  }
 
  public viewSTVerbalCommunicationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSTVerbalCommunicationForm,data
    );
  }
  public getSTNonVerbalCommunicationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSTNonVerbalCommunicationForm,data
    );
  }
  public viewSTNonVerbalCommunicationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSTNonVerbalCommunicationForm,data
    );
  }
  public getOTHandFunctionsForm(data): any {
    return this.apiService.post(HistoryConstants.API.getOTHandFunctionsForm,data);
  }
  public viewOTHandFunctionsForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewOTHandFunctionsForm,data);
  }

  public getOTNonEquilibriumCoordinationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getOTNonEquilibriumCoordinationForm,data
    );
  }
  public viewOTNonEquilibriumCoordinationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewOTNonEquilibriumCoordinationForm,data
    );
  }
  public getOTEquilibriumCoOrdinationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getOTEquilibriumCoOrdinationForm,data
    );
  }
  public viewOTEquilibriumCoordinationForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewOTEquilibriumCoordinationForm,data
    );
  }
  public getOTCognitionAndPerceptionSkillsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getOTCognitionAndPerceptionSkillsForm,data
    );
  }
  public viewOTCognitionAndPerceptionForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewOTCognitionAndPerceptionForm,data
    );
  }
  public getOTSensoryExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.getOTSensoryExamForm,data);
  }
  public viewOTSensoryExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewOTSensoryExamForm,data);
  }
  public getOTSensoryProfileForm(data): any {
    return this.apiService.post(HistoryConstants.API.getOTSensoryProfileForm,data);
  }
  public viewOTSensoryProfileForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewOTSensoryProfileForm,data);
  }
  public getAddtionalinfoForm(data): any {
    return this.apiService.post(HistoryConstants.API.getAddtionalinfoForm,data);
  }
  public viewAddtionalinfoForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewAddtionalinfoForm,data);
  }
  public getPTFunctionalAbilitiesform(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTFunctionalAbilitiesform,data
    );
  }
  public viewPTFunctionalAbilitiesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTFunctionalAbilitiesForm,data
    );
  }
  public getPTFunctionalLimitationsform(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTFunctionalLimitationsform,data
    );
  }
  public viewPTFunctionalLimitationsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTFunctionalLimitationsForm,data
    );
  }
  public getPTPosturalSystemAlignmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTPosturalSystemAlignmentForm,data
    );
  }
  public viewPTPosturalSystemAlignmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTPosturalSystemAlignmentForm,data
    );
  }
  public getPTPosturalSystemBOSForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTPosturalSystemBOSForm,data);
  }
  public viewPTPosturalSystemBOSForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPTPosturalSystemBOSForm,data);
  }
  public getPTPosturalSystemCOMForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTPosturalSystemCOMForm,data);
  }
  public viewPTPosturalSystemCOMForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPTPosturalSystemCOMForm,data);
  }
  public getPTAnticipatoryControlFrom(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTAnticipatoryControlFrom,data
    );
  }
  public viewPTAnticipatoryControlForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTAnticipatoryControlForm,data
    );
  }
  public getPTMovementSystemImpairmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTMovementSystemImpairmentForm,data
    );
  }
  public getPTRangeSpeedofMovementForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTRangeSpeedofMovementForm,data
    );
  }
  public viewPTRangeSpeedofMovementForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTRangeSpeedofMovementForm,data
    );
  }
  public viewPTStabilityMobilityForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTStabilityMobilityForm,data
    );
  }
  public viewPTMovementSystemImpairmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTMovementSystemImpairmentForm,data
    );
  }
  public viewPTRegulatorySystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTRegulatorySystemForm,data
    );
  }
  public viewPTNeurometerSystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTNeurometerSystemForm,data
    );
  }
  public viewPTMusculoskeletalSystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTMusculoskeletalSystemForm,data
    );
  }
  public viewPTSensorySystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTSensorySystemForm,data
    );
  }
  public viewPTCognitiveSystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTCognitiveSystemForm,data
    );
  }
  public viewNICHQVanderbiltADHDParentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewNICHQVanderbiltADHDParentForm,data
    );
  }
  public viewSequinFormBoardTestForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSequinFormBoardTestForm,data
    );
  }
  public viewChildhoodAutismRatingScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildhoodAutismRatingScaleForm,data
    );
  }
  public viewVinelandSocialMaturityScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewVinelandSocialMaturityScaleForm,data
    );
  }
  public viewGeselsDrawingTestofintelligenceForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewGeselsDrawingTestofintelligenceForm,data
    );
  }
  public viewMalinIntelligenceScaleforIndianChildrenForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewMalinIntelligenceScaleforIndianChildrenForm,data
    );
  }
  public viewDevelopmentalProfileForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewDevelopmentalProfileForm,data
    );
  }
  public viewChildBehaviorChecklistForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildBehaviorChecklistForm,data
    );
  }
  public submitEpidemiologicalStudiesDepressionScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitEpidemiologicalStudiesDepressionScaleForm,data
    );
  }
  public viewDSMVCriteriaForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewDSMVCriteriaForm,data
    );
  }
  public editDSMVASDCriteria(data): any {
    return this.apiService.post(
      HistoryConstants.API.editDSMVASDCriteria,data
    );
  }
  public viewDSMVASDCriteria(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewDSMVASDCriteria,data
    );
  }
  public submitDSMVCriteriaForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitDSMVCriteriaForm,data
    );
  }
  public DSMVADHDCriteriaReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.DSMVADHDCriteriaReport,data
    );
  }
  public submitDSMVADHDCriteria(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitDSMVADHDCriteria,data
    );
  }
  public submitParentsQuestionCkfuScale(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitParentsQuestionCkfuScale,data
    );
  }
  public viewCKFollowUp(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewCKFollowUp,data
    );
  }
  public submitCKFU(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitCKFU,data
    );
  }
  public SocialResponsivenessScaleReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SocialResponsivenessScaleReport,data
    );
  }
  public submitSocialResponsivenessScaleTwo(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitSocialResponsivenessScaleTwo,data
    );
  }
  public submitDSMVASDCriteria(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitDSMVASDCriteria,data
    );
  }
  public submitDSMVASDCriteriass(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitDSMVASDCriteriass,data
    );
  }
  public viewEpidemiologicalStudiesDepressionScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewEpidemiologicalStudiesDepressionScaleForm,data
    );
  }
  public viewEpidemiologicalStudiesDepressionScaleReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewEpidemiologicalStudiesDepressionScaleReport,data
    );
  }
  public viewMalinIntelligenceScaleforIndianChildrenReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewMalinIntelligenceScaleforIndianChildrenReport,data
    );
  }
  public viewNICHQVanderbiltADHDParentReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewNICHQVanderbiltADHDParentReport,data
    );
  }
  public getFollowUpDate(data): any {
    return this.apiService.post(
      HistoryConstants.API.getFollowUpDate,data
    );
  }
  public SessionNotesReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SessionNotesReport,data
    );
  }
  public ProvisionalDiagnosisReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ProvisionalDiagnosisReport,data
    );
  }
  public VisitReasonReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.VisitReasonReport,data
    );
  }
  public PastHistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PastHistoryReport,data
    );
  }
  public PrenatalHistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PrenatalHistoryReport,data
    );
  }
  public PatientBirthHistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PatientBirthHistoryReport,data
    );
  }
  public DevelopmentalHistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.DevelopmentalHistoryReport,data
    );
  }
  public SpeechDevelopmentHistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpeechDevelopmentHistoryReport,data
    );
  }
  public socialhistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.socialhistoryReport,data
    );
  }
  public medicalhistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.medicalhistoryReport,data
    );
  }
  public familyhistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.familyhistoryReport,data
    );
  }
  public educationhistoryReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.educationhistoryReport,data
    );
  }
  public GeneralExamReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.GeneralExamReport,data
    );
  }
  public VitalsExamReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.VitalsExamReport,data
    );
  }
  public SystemicExamReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SystemicExamReport,data
    );
  }
  public STOroperipheralExam(data): any {
    return this.apiService.post(
      HistoryConstants.API.STOroperipheralExam,data
    );
  }
  public STArticulationSpeechIntelligibilityReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.STArticulationSpeechIntelligibilityReport,data
    );
  }
  public STArticulationVoiceReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.STArticulationVoiceReport,data
    );
  }
  public CognitivePrerequitesReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.CognitivePrerequitesReport,data
    );
  }
  public STVerbalCommunication(data): any {
    return this.apiService.post(
      HistoryConstants.API.STVerbalCommunication,data
    );
  }
  public STNonVerbalCommunicationReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.STNonVerbalCommunicationReport,data
    );
  }
  public OTEquilibriumCoordinationReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTEquilibriumCoordinationReport,data
    );
  }
  public OTCognitionAndPerceptionReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTCognitionAndPerceptionReport,data
    );
  }
  public OTSensoryExamReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTSensoryExamReport,data
    );
  }
  public OTSensoryProfileReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTSensoryProfileReport,data
    );
  }
  public AddtionalinfoReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.AddtionalinfoReport,data
    );
  }
  public PTFunctionalAbilitiesReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTFunctionalAbilitiesReport,data
    );
  }
  public PTFunctionalLimitationsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTFunctionalLimitationsReport,data
    );
  }
  public PTPosturalSystemBOSReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTPosturalSystemBOSReport,data
    );
  }
  public PTPosturalSystemCOMReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTPosturalSystemCOMReport,data
    );
  }
  public PTAnticipatoryControlReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTAnticipatoryControlReport,data
    );
  }
  public PTPosturalCounterbalanceReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTPosturalCounterbalanceReport,data
    );
  }
  public PTPosturalSystemImpairmentsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTPosturalSystemImpairmentsReport,data
    );
  }
  public PTMovementSystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTMovementSystemReport,data
    );
  }
  public PTMovementStrategiesReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTMovementStrategiesReport,data
    );
  }
  public PTMovementSystemImpairmentReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTMovementSystemImpairmentReport,data
    );
  }
  public PTRegulatorySystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTRegulatorySystemReport,data
    );
  }
  public PTMusculoskeletalSystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTMusculoskeletalSystemReport,data
    );
  }
  public PTRangeSpeedofMovementReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTRangeSpeedofMovementReport,data
    );
  }
  public OTHandFunctionsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTHandFunctionsReport,data
    );
  }
  public OTNonEquilibriumCoordinationReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.OTNonEquilibriumCoordinationReport,data
    );
  }
  public PTPosturalSystemAlignmentReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTPosturalSystemAlignmentReport,data
    );
  }
  public PTStabilityMobilityReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTStabilityMobilityReport,data
    );
  }
  public PTNeurometerSystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTNeurometerSystemReport,data
    );
  }
  public PTSensorySystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTSensorySystemReport,data
    );
  }
  public PTCognitiveSystemReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.PTCognitiveSystemReport,data
    );
  }
  public ReceptiveLanguageAssessmentReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ReceptiveLanguageAssessmentReport,data
    );
  }
  public ExpressiveLanguageAssessmentReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ExpressiveLanguageAssessmentReport,data
    );
  }
  public ConnersParentRatingScaleReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ConnersParentRatingScaleReport,data
    );
  }
  public SpecialEdassessmenttwoyearsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpecialEdassessmenttwoyearsReport,data
    );
  }
  public SpecialEdassessmentthreeyearsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpecialEdassessmentthreeyearsReport,data
    );
  }
  public SpecialEdassessmentthreefouryearsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpecialEdassessmentthreefouryearsReport,data
    );
  }
  public SpecialEdassessmentfouryearsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpecialEdassessmentfouryearsReport,data
    );
  }
  public SpecialEdassessmentsevenyearsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.SpecialEdassessmentsevenyearsReport,data
    );
  }
  public DSMVASDCriteriaReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.DSMVASDCriteriaReport,data
    );
  }
  public languageExposureReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.languageExposureReport,data
    );
  }
  public ParentConcernReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ParentConcernReport,data
    );
  }
  public ProvisionalDiagnosisFormReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.ProvisionalDiagnosisFormReport,data
    );
  }
  public DiagnosticFormulationsReport(data): any {
    return this.apiService.post(
      HistoryConstants.API.DiagnosticFormulationsReport,data
    );
  }





  public viewConnersParentRatingScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewConnersParentRatingScaleForm,data
    );
  }
  public viewRavenStandardProgressiveMatricesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewRavenStandardProgressiveMatricesForm,data
    );
  }
  public viewReceptiveLanguageAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewReceptiveLanguageAssessmentForm,data
    );
  }
  public viewExpressiveLanguageAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewExpressiveLanguageAssessmentForm,data
    );
  }
  public viewStutteringAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewStutteringAssessmentForm,data
    );
  }
  public viewSpecialEdassessmenttwoyearsFForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpecialEdassessmenttwoyearsFForm,data
    );
  }
  public viewSpecialEdassessmentthreeyearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpecialEdassessmentthreeyearsForm,data
    );
  }
  public viewSpecialEdassessmentfouryearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpecialEdassessmentfouryearsForm,data
    );
  }
  public viewSpecialEdassessmentsevenyearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpecialEdassessmentsevenyearsForm,data
    );
  }
 
  public viewHARSAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewHARSAssessmentForm,data
    );
  }
  public getAllBranchDtl():any{
    return this.apiService.get(HistoryConstants.API.getAllBranchDtl);
  }

  public ServiceNames():any{
    return this.apiService.get(HistoryConstants.API.ServiceNames);
  }

  public getTherapistsBranch(data): any {
    return this.apiService.post(
      HistoryConstants.API.getTherapistsBranch,data
    );
  }
  public getPTPosturalCounterbalance(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTPosturalCounterbalance,data
    );
  }
  public viewPTPosturalCounterbalanceForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTPosturalCounterbalanceForm,data
    );
  }
  public chooseBranch(data): any {
    return this.apiService.post(
      HistoryConstants.API.chooseBranch,data
    );
  }
  public getPTPosturalImpairments(data): any {
    return this.apiService.post(HistoryConstants.API.getPTPosturalImpairments,data);
  }
  public getPTMovementSystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTMovementSystemForm,data);
  }
  public viewPTMovementSystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewPTMovementSystemForm,data);
  }
  public getPTMovementStrategiesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTMovementStrategiesForm,data
    );
  }
  public viewPTMovementStrategiesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewPTMovementStrategiesForm,data
    );
  }
  public getPTStabilityMobilityForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTStabilityMobilityForm,data);
  }
  public getPTRegulatorySystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTRegulatorySystemForm,data);
  }
  public getPTNeurometerSystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTNeurometerSystemForm,data);
  }
  public getPTMusculoskeletalSystemForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getPTMusculoskeletalSystemForm,data
    );
  }
  public getPTSensorySystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTSensorySystemForm,data);
  }
  public getPTCognitiveSystemForm(data): any {
    return this.apiService.post(HistoryConstants.API.getPTCognitiveSystemForm,data);
  }
  public getNICHQVanderbiltADHDParentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getNICHQVanderbiltADHDParentForm,data
    );
  }
  public getSequinFormBoardTestForm(data): any {
    return this.apiService.post(HistoryConstants.API.getSequinFormBoardTestForm,data);
  }
  public getChildhoodAutismRatingScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getChildhoodAutismRatingScaleForm,data
    );
  }
  public editCKAutismScreening(data): any {
    return this.apiService.post(
      HistoryConstants.API.editCKAutismScreening,data
    );
  }
  public viewCKASAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewCKASAssessmentForm,data
    );
  }
  public submitCKASAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitCKASAssessmentForm,data
    );
  }
  public getVinelandSocialMaturityScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getVinelandSocialMaturityScaleForm,data
    );
  }
  public getGeselsDrawingTestofintelligenceForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getGeselsDrawingTestofintelligenceForm,data
    );
  }
  public getMalinIntelligenceScaleforIndianChildrenForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getMalinIntelligenceScaleforIndianChildrenForm,data
    );
  }
  public getDevelopmentalProfileForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getDevelopmentalProfileForm,data
    );
  }
  public getChildBehaviorChecklistForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getChildBehaviorChecklistForm,data
    );
  }
  public getConnersParentRatingScaleForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getConnersParentRatingScaleForm,data
    );
  }
  public getRavenStandardProgressiveMatricesForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getRavenStandardProgressiveMatricesForm,data
    );
  }
  public getReceptiveLanguageAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getReceptiveLanguageAssessmentForm,data
    );
  }
  public getExpressiveLanguageAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getExpressiveLanguageAssessmentForm,data
    );
  }
  public getStutteringAssessmentForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getStutteringAssessmentForm,data
    );
  }
  public getSpecialEdassessmenttwoyearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpecialEdassessmenttwoyearsForm,data
    );
  }
  public getIndianScaleAssessmentAutismForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getIndianScaleAssessmentAutismForm,data
    );
  }
  public viewIndianScaleAssessmentAutismForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewIndianScaleAssessmentAutismForm,data
    );
  }
  public submitIndianScaleAssessmentAutismForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.submitIndianScaleAssessmentAutismForm,data
    );
  }
  public getSpecialEdassessmentsevenyearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpecialEdassessmentsevenyearsForm,data
    );
  }
  public getSpecialEdassessmentfouryearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpecialEdassessmentfouryearsForm,data
    );
  }
  public getSpecialEdassessmentthreefouryearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpecialEdassessmentthreefouryearsForm,data
    );
  }
  public viewSpecialEdassessmentthreefouryearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.viewSpecialEdassessmentthreefouryearsForm,data
    );
  }
  public getSpecialEdassessmentthreeyearsForm(data): any {
    return this.apiService.post(
      HistoryConstants.API.getSpecialEdassessmentthreeyearsForm,data
    );
  }
  public getSTOroperipheralExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.getSTOroperipheralExamForm,data);
  }
  public viewSTOroperipheralExamForm(data): any {
    return this.apiService.post(HistoryConstants.API.viewSTOroperipheralExamForm,data);
  }

  public submitSTOroperipheralExamForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSTOroperipheralExamForm,
      data
    );
  }

  public submitCognitivePrerequitesForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitCognitivePrerequitesForm,
      data
    );
  }
  public submitSTArticulationVoiceForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSTArticulationVoiceForm,
      data
    );
  }
  public submitSTArticulationSpeechIntelligibilityForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSTArticulationSpeechIntelligibilityForm,
      data
    );
  }
  public submitPragmaticSkillsForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPragmaticSkillsForm,
      data
    );
  }
  public submitSystemicExamForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSystemicExamForm,
      data
    );
  }
  public submitVitalsExamForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitVitalsExamForm,
      data
    );
  }
  public submitGeneralExamForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitGeneralExamForm,
      data
    );
  }
  public submitSTVerbalCommunicationForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSTVerbalCommunicationForm,
      data
    );
  }
  public submitOTSensoryExamForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTSensoryExamForm,
      data
    );
  }
  public submitOTSensoryProfileForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTSensoryProfileForm,
      data
    );
  }
  public submitAddtionalinfoForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitAddtionalinfoForm,
      data
    );
  }
  public submitPTFunctionalLimitationsForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTFunctionalLimitationsForm,
      data
    );
  }
  public submitPTFunctionalAbilitiesForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTFunctionalAbilitiesForm,
      data
    );
  }
  public submitPTAnticipatoryControlForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTAnticipatoryControlForm,
      data
    );
  }
  public submitPTPosturalCounterbalanceForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTPosturalCounterbalanceForm,
      data
    );
  }
  public submitPTMovementSystemImpairmentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTMovementSystemImpairmentForm,
      data
    );
  }
  public submitPTCognitiveSystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTCognitiveSystemForm,
      data
    );
  }
  public submitNICHQVanderbiltADHDParentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitNICHQVanderbiltADHDParentForm,
      data
    );
  }
  public submitSequinFormBoardTestForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSequinFormBoardTestForm,
      data
    );
  }
  public submitChildhoodAutismRatingScaleForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitChildhoodAutismRatingScaleForm,
      data
    );
  }
  public submitVinelandSocialMaturityScaleForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitVinelandSocialMaturityScaleForm,
      data
    );
  }
  public submitGeselsDrawingTestofintelligenceForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitGeselsDrawingTestofintelligenceForm,
      data
    );
  }
  public submitMalinIntelligenceScaleforIndianChildrenForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitMalinIntelligenceScaleforIndianChildrenForm,
      data
    );
  }
  public submitChildBehaviorChecklistForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitChildBehaviorChecklistForm,
      data
    );
  }
  public submitDevelopmentalProfileForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitDevelopmentalProfileForm,
      data
    );
  }
  public submitConnersParentRatingScaleForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitConnersParentRatingScaleForm,
      data
    );
  }
  public submitRavenStandardProgressiveMatricesForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitRavenStandardProgressiveMatricesForm,
      data
    );
  }
  public submitReceptiveLanguageAssessmentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitReceptiveLanguageAssessmentForm,
      data
    );
  }
  public submitExpressiveLanguageAssessmentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitExpressiveLanguageAssessmentForm,
      data
    );
  }
  public submitStutteringAssessmentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitStutteringAssessmentForm,
      data
    );
  }
  public submitOTHandFunctionsForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTHandFunctionsForm,
      data
    );
  }
  public submitOTNonEquilibriumCoordinationForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTNonEquilibriumCoordinationForm,
      data
    );
  }
  public submitPTMusculoskeletalSystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTMusculoskeletalSystemForm,
      data
    );
  }
  public submitPTNeurometerSystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTNeurometerSystemForm,
      data
    );
  }
  public submitPTRegulatorySystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTRegulatorySystemForm,
      data
    );
  }

  public submitPTSensorySystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTSensorySystemForm,
      data
    );
  }
  public submitPTStabilityMobilityForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTStabilityMobilityForm,
      data
    );
  }
  public submitPTRangeSpeedofMovementForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTRangeSpeedofMovementForm,
      data
    );
  }
  public submitPTMovementSystemForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTMovementSystemForm,
      data
    );
  }
  public submitPTPosturalSystemImpairments(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTPosturalSystemImpairments,
      data
    );
  }
  public submitPTPosturalSystemCOMForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTPosturalSystemCOMForm,
      data
    );
  }
  public submitPTPosturalSystemBOSForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTPosturalSystemBOSForm,
      data
    );
  }
  public submitPTPosturalSystemAlignmentForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTPosturalSystemAlignmentForm,
      data
    );
  }
  public submitOTCognitionAndPerceptionForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTCognitionAndPerceptionForm,
      data
    );
  }
  public submitOTEquilibriumCoordinationForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitOTEquilibriumCoordinationForm,
      data
    );
  }
  public submitSTNonVerbalCommunicationForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitSTNonVerbalCommunicationForm,
      data
    );
  }
  public submitPTMovementStrategiesForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPTMovementStrategiesForm,
      data
    );
  }

  public submitSpecialEdassessmenttwoyearsFForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitSpecialEdassessmenttwoyearsFForm, data);
  }
  public submitSpecialEdassessmentthreeyearsForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitSpecialEdassessmentthreeyearsForm, data);
  }
  public submitSpecialEdassessmentthreefouryearsForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitSpecialEdassessmentthreefouryearsForm, data);
  }
  public submitSpecialEdassessmentfouryearsForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitSpecialEdassessmentfouryearsForm, data);
  }
  public submitSpecialEdassessmentsevenyearsForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitSpecialEdassessmentsevenyearsForm, data);
  }


  public getcards(): any {
    return this.apiService.get(HistoryConstants.API.getcards);
  }

  public AddServiceCategoryForm(): any {
    return this.apiService.get(HistoryConstants.API.AddServiceCategoryForm);
  }

  public submitServiceCategoryForm(formData: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitServiceCategoryForm,
      formData
    );
  }

  public AddServicesForm(): any {
    return this.apiService.get(HistoryConstants.API.AddServicesForm);
  }

  public changeCategoryStatus(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.changeCategoryStatus,
      request
    );
  }

  public AddServicePackageForms(): any {
    return this.apiService.get(HistoryConstants.API.AddServicePackageForms);
  }

  public submitServicePackageForms(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitServicePackageForms,
      data
    );
  }

  public medicalProfileSubmit(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.medicalProfileSubmit,
      data
    );
  }

  public getServicePackage(): any {
    return this.apiService.get(HistoryConstants.API.getServicePackage);
  }

  public AddPromotionsForms(): any {
    return this.apiService.get(HistoryConstants.API.AddPromotionsForms);
  }

  public getServiceCategory(): any {
    return this.apiService.get(HistoryConstants.API.getServiceCategory);
  }

  public deleteServiceCategory(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteServiceCategory,
      request
    );
  }

  public submitStutteringHistoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitStutteringHistoryForm,
      data
    );
  }
  public submitServicePackageVideo(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitServicePackageVideo,
      data
    );
  }
  public submitServicesForm(FormData: any): any {
    return this.apiService.post(HistoryConstants.API.submitServicesForm, FormData);
  }

  public EditServicesForm(request: any): any {
    return this.apiService.post(HistoryConstants.API.AddServicesForm, request);
  }
  public EditServicePackageForms(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.AddServicePackageForms,
      request
    );
  }
  public EditServiceCategoryForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.AddServiceCategoryForm,
      request
    );
  }
  public AddproductCatalogCategoryForm(): any {
    return this.apiService.get(
      HistoryConstants.API.AddproductCatalogCategoryForm
    );
  }
  public getproductCatalogCategory(): any {
    return this.apiService.get(HistoryConstants.API.getproductCatalogCategory);
  }
  public deleteproductCatalogCategory(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteproductCatalogCategory,
      request
    );
  }
  public ActivateproductCatalogCategory(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.ActivateproductCatalogCategory,
      request
    );
  }
  public submitproductCatalogCategoryForm(formData: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitproductCatalogCategoryForm,
      formData
    );
  }
  public submitproductCatalogForm(formData: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitproductCatalogForm,
      formData
    );
  }
  public deleteproductCatalog(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteproductCatalog,
      request
    );
  }
  public getproductCatalogPro(): any {
    return this.apiService.get(HistoryConstants.API.getproductCatalogPro);
  }
  public AddproductCatalogForm(): any {
    return this.apiService.get(HistoryConstants.API.AddproductCatalogForm);
  }
  public editproductCatalogCategoryForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.AddproductCatalogCategoryForm,
      request
    );
  }
  public submitServicePackageImage(formData: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitServicePackageImage,
      formData
    );
  }
  public EditproductCatalogForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.AddproductCatalogForm,
      request
    );
  }
  public deleteServicePackage(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteServicePackage,
      request
    );
  }

  public getProductMenu(): any {
    return this.apiService.get(HistoryConstants.API.getProductMenu);
  }
// Added by Vipul on 19-06-2023 to save articles
  public submitArticles(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitArticles,data);
  }

  public submitPromotionForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitPromotionForm, data);
  }
  public getPromotionsDtls(): any {
    return this.apiService.get(HistoryConstants.API.getPromotionsDtls);
  }
  public AddservicePreTreatmentForm(): any {
    return this.apiService.get(HistoryConstants.API.AddservicePreTreatmentForm);
  }
  public AddservicePostTreatmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.AddservicePostTreatmentForm
    );
  }
  public deletePromotions(request: any): any {
    return this.apiService.post(HistoryConstants.API.deletePromotions, request);
  }
  public submitservicePreTreatment(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitservicePreTreatment,
      data
    );
  }
  public submitservicePostTreatment(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitservicePostTreatment,
      data
    );
  }
  public AddServicePackageVideoLink(): any {
    return this.apiService.get(HistoryConstants.API.AddServicePackageVideoLink);
  }
  public EditPromotionsForms(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.AddPromotionsForms,
      request
    );
  }
  public getServicePro(): any {
    return this.apiService.get(HistoryConstants.API.getServicePro);
  }
  public AddInventoryForm(): any {
    return this.apiService.get(HistoryConstants.API.AddInventoryForm);
  }
  public submitInventoryForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitInventoryForm, data);
  }
  public getInventoryProductDtls(): any {
    return this.apiService.get(HistoryConstants.API.getInventoryMedicalDtls);
  }
  public getInventoryConsumableDtls(): any {
    return this.apiService.get(HistoryConstants.API.getInventoryConsumableDtls);
  }
  public getInventoryEquipmentDtls(): any {
    return this.apiService.get(HistoryConstants.API.getInventoryEquipmentDtls);
  }
  public AddQTYInventoryForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.AddQTYInventoryForm, data);
  }
  public DeductQTYInventoryForm(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.DeductQTYInventoryForm,
      data
    );
  }
  public submitAddQTYInventory(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitAddQTYInventory,
      data
    );
  }
  public submitDeductQTYInventory(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitDeductQTYInventory,
      data
    );
  }
  public EditservicePreTreatmentForm(request: any): any {
    return this.apiService.post(HistoryConstants.API.AddservicePreTreatmentForm, request);
  }
  public AddPrescriptionForm():any{
    return this.apiService.get(HistoryConstants.API.AddPrescriptionForm);
  }
  public getAddNewCouponForm():any{
    return this.apiService.get(HistoryConstants.API.getAddNewCouponForm);
  }
  public submitNewCoupon(data: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitNewCoupon,
      data
    );
  }

  public getCheckInForm(data): any {
    return this.apiService.post(HistoryConstants.API.getCheckInForm,data);
  }


  public checkINAppointment(data): any {
    return this.apiService.post(HistoryConstants.API.checkINAppointment,data);
  }

  public addInvoice(request: any): any {
    return this.apiService.post(HistoryConstants.API.addInvoice, request);
  }

  public addCheckInForm(request: any): any {
    return this.apiService.post(HistoryConstants.API.addCheckInForm, request);
  }

  public blankCellAppointment(request,request2): any {
    return this.apiService.post(HistoryConstants.API.blankCellAppointment + request, request2);
  }

  public addAppInvoice(request): any {
    return this.apiService.post(HistoryConstants.API.addAppInvoice,request);
  }


  // public SubmitData(request): any {
  //   return this.apiService.postAPI(PricingConstants.API.SubmitData, request);
  // }

  public getDropdownForInvoice():any{
    return this.apiService.get(HistoryConstants.API.getDropdownForInvoice);
  }
  public CreateInvoiceFromApp(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.CreateInvoiceFromApp,
      request
    );
  }
  public CreateInvoiceFromPackage(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.CreateInvoiceFromPackage,
      request
    );
  }
  public addReferredDoctorForm():any{
    return this.apiService.get(HistoryConstants.API.addReferredDoctorForm);
  }
  public addReferredDoctor(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.addReferredDoctor,
      request
    );
  }
  public getReferredDoctor():any{
    return this.apiService.get(HistoryConstants.API.getReferredDoctor);
  }
  public editReferredDoctorForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.editReferredDoctorForm,
      request
    );
  }
  public deleteReferDoctor(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteReferDoctor,
      request
    );
  }
  public getPatientDdl():any{
    return this.apiService.get(HistoryConstants.API.getPatientDdl);
  }

  public getAppointDdl():any{
    return this.apiService.get(HistoryConstants.API.getAppointDdl);
  }

  public submitPackageForPatient(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPackageForPatient,
      request
    );
  }
  public submitInvoiceForPatient(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitInvoiceForPatient,
      request
    );
  }
  public submitPackageInvoiceForAppointment(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPackageInvoiceForAppointment,
      request
    );
  }

  public submitNewPatientVisit(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitNewPatientVisit,
      request
    );
  }
  public getAddStaffForm():any{
    return this.apiService.get(HistoryConstants.API.getAddStaffForm);
  }
  public submitStaffForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitStaffForm,
      request
    );
  }
  public getTherapists():any{
    return this.apiService.get(HistoryConstants.API.getTherapists);
  }
 
  public getStaffs():any{
    return this.apiService.get(HistoryConstants.API.getStaffs);
  }
  public deleteStaffs(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteStaffs,
      request
    );
  }
  public deleteTherapists(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.deleteTherapists,
      request
    );
  }
  public SubmitTherapistsBranch(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.SubmitTherapistsBranch,
      request
    );
  }
  public editPrescriptionDtl(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.editPrescriptionDtl,
      request
    );
  }
  public submitPrescription(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPrescription,
      request
    );
  }
  public editCKADHDScreening(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.editCKADHDScreening,
      request
    );
  }
  public viewCKADHDScreening(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewCKADHDScreening,
      request
    );
  }
  public submitCKADHDScreening(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitCKADHDScreening,
      request
    );
  }
  public submitPrescription2(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPrescription2,
      request
    );
  }
  public getpackagedetailedview(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getpackagedetailedview,
      request
    );
  }
  public packageInvDetails(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.packageInvDetails,
      request
    );
  }
  public getDetailedPackageReceipt(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getDetailedPackageReceipt,
      request
    );
  }
  public CreateInvoiceForPartnerOrg(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.CreateInvoiceForPartnerOrg,
      request
    );
  }
  public addPartnerInvoice(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.addPartnerInvoice,
      request
    );
  }
  public checkPartnerOrg(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.checkPartnerOrg,
      request
    );
  }
  public getPrepaidbalance(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getPrepaidbalance,
      request
    );
  }
  public dueBalanceInvoice(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.dueBalanceInvoice,
      request
    );
  }
  public adddueBalanceInvoice(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.adddueBalanceInvoice,
      request
    );
  }
  public getpackageAlldetailedview(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getpackageAlldetailedview,
      request
    );
  }
  public MiscReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.MiscReport,
      request
    );
  }
  public getPatientDetailFromAppointment(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getPatientDetailFromAppointment,
      request
    );
  }
  public viewVinelandSocialMaturityScaleReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewVinelandSocialMaturityScaleReport,
      request
    );
  }
  public viewChildhoodAutismRatingScaleReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildhoodAutismRatingScaleReport,
      request
    );
  }
 
  public viewIndianScaleAssessmentAutismReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewIndianScaleAssessmentAutismReport,
      request
    );
  }
  public viewSequinFormBoardTestReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewSequinFormBoardTestReport,
      request
    );
  }
  public viewRavenStandardProgressiveMatricesReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewRavenStandardProgressiveMatricesReport,
      request
    );
  }
  public viewGeselsDrawingTestofintelligenceReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewGeselsDrawingTestofintelligenceReport,
      request
    );
  }
  public viewPerceptualAndVisualMotorAbilityForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewPerceptualAndVisualMotorAbilityForm,
      request
    );
  }
  public submitPerceptualAndVisualMotorAbilityForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitPerceptualAndVisualMotorAbilityForm,
      request
    );
  }
  public viewWechslerTestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewWechslerTestForm,
      request
    );
  }
  public getlanguageExposure(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getlanguageExposure,
      request
    );
  }
  public getDiagnosticFormulations(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getDiagnosticFormulations,
      request
    );
  }
  public getProvisionalDiagnosis(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getProvisionalDiagnosis,
      request
    );
  }
  public getParentConcern(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.getParentConcern,
      request
    );
  }
  public viewDevelopmentalProfileReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewDevelopmentalProfileReport,
      request
    );
  }
  public viewPerceptualAndVisualMotorAbilityReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewPerceptualAndVisualMotorAbilityReport,
      request
    );
  }
  public viewWechslerTestReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewWechslerTestReport,
      request
    );
  }
  public submitWechslerTestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitWechslerTestForm,
      request
    );
  }
  public submitChildAnxietyRelatedDisordersForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitChildAnxietyRelatedDisordersForm,
      request
    );
  }
  public viewChildAnxietyRelatedDisordersForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildAnxietyRelatedDisordersForm,
      request
    );
  }
  public viewChildBehaviorChecklistReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildBehaviorChecklistReport,
      request
    );
  }
  public viewChildAnxietyRelatedDisordersReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewChildAnxietyRelatedDisordersReport,
      request
    );
  }
  public submitHumanFormDrawingtestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitHumanFormDrawingtestForm,
      request
    );
  }
 
  public submitHumanTreePersonTestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitHumanTreePersonTestForm,
      request
    );
  }
  public viewHumanTreePersonTestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewHumanTreePersonTestForm,
      request
    );
  }
  public viewHumanTreePersonTestReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewHumanTreePersonTestReport,
      request
    );
  }
  public viewHumanFormDrawingtestForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewHumanFormDrawingtestForm,
      request
    );
  }
  public viewHumanFormDrawingtestReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewHumanFormDrawingtestReport,
      request
    );
  }
  public viewDSMVCriteriaReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.viewDSMVCriteriaReport,
      request
    );
  }
  public PatientsReport(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.PatientsReport,
      request
    );
  }
  public submitParentConcernForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitParentConcernForm,
      request
    );
  }
  public submitProvisionalDiagForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitProvisionalDiagForm,
      request
    );
  }
 
  public submitlanguageExposureForm(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitlanguageExposureForm,
      request
    );
  }
 
  public submitDiagnosticFormulations(request: any): any {
    return this.apiService.post(
      HistoryConstants.API.submitDiagnosticFormulations,
      request
    );
  }
 
 

}



