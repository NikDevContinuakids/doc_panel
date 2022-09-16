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
  public getVisitReasonForm(): any {
    return this.apiService.get(HistoryConstants.API.getVisitReasonForm);
  }
  public getPastHistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getPastHistoryForm);
  }
  public getPrenatalHistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getPrenatalHistoryForm);
  }
  public getPatientBirthHistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getPatientBirthHistoryForm);
  }
  public getDevelopmentalHistoryForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getDevelopmentalHistoryForm
    );
  }
  public getSpeechDevelopmentHistoryForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpeechDevelopmentHistoryForm
    );
  }
  public getsocialhistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getsocialhistoryForm);
  }
  public getmedicalhistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getmedicalhistoryForm);
  }
  public getfamilyhistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getfamilyhistoryForm);
  }
  public geteducationhistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.geteducationhistoryForm);
  }
  public getstutteringhistoryForm(): any {
    return this.apiService.get(HistoryConstants.API.getstutteringhistoryForm);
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
  public getVitalsExamForm(): any {
    return this.apiService.get(HistoryConstants.API.getVitalsExamForm);
  }

  public getGeneralExamForm(): any {
    return this.apiService.get(HistoryConstants.API.getGeneralExamForm);
  }
  public getSystemicExamForm(): any {
    return this.apiService.get(HistoryConstants.API.getSystemicExamForm);
  }
  public getPragmaticSkillsForm(): any {
    return this.apiService.get(HistoryConstants.API.getPragmaticSkillsForm);
  }
  public getSTArticulationSpeechIntelligibilityForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSTArticulationSpeechIntelligibilityForm
    );
  }
  public getAddSTArticulationVoiceForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getAddSTArticulationVoiceForm
    );
  }
  public getCognitivePrerequitesForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getCognitivePrerequitesForm
    );
  }
  public getSTVerbalCommunicationForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSTVerbalCommunicationForm
    );
  }
  public getSTNonVerbalCommunicationForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSTNonVerbalCommunicationForm
    );
  }
  public getOTHandFunctionsForm(): any {
    return this.apiService.get(HistoryConstants.API.getOTHandFunctionsForm);
  }

  public getOTNonEquilibriumCoordinationForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getOTNonEquilibriumCoordinationForm
    );
  }
  public getOTEquilibriumCoOrdinationForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getOTEquilibriumCoOrdinationForm
    );
  }
  public getOTCognitionAndPerceptionSkillsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getOTCognitionAndPerceptionSkillsForm
    );
  }
  public getOTSensoryExamForm(): any {
    return this.apiService.get(HistoryConstants.API.getOTSensoryExamForm);
  }
  public getOTSensoryProfileForm(): any {
    return this.apiService.get(HistoryConstants.API.getOTSensoryProfileForm);
  }
  public getAddtionalinfoForm(): any {
    return this.apiService.get(HistoryConstants.API.getAddtionalinfoForm);
  }
  public getPTFunctionalAbilitiesform(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTFunctionalAbilitiesform
    );
  }
  public getPTFunctionalLimitationsform(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTFunctionalLimitationsform
    );
  }
  public getPTPosturalSystemAlignmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTPosturalSystemAlignmentForm
    );
  }
  public getPTPosturalSystemBOSForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTPosturalSystemBOSForm);
  }
  public getPTPosturalSystemCOMForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTPosturalSystemCOMForm);
  }
  public getPTAnticipatoryControlFrom(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTAnticipatoryControlFrom
    );
  }
  public getPTMovementSystemImpairmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTMovementSystemImpairmentForm
    );
  }
  public getPTRangeSpeedofMovementForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTRangeSpeedofMovementForm
    );
  }
  public getPTPosturalCounterbalance(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTPosturalCounterbalance
    );
  }
  public getPTPosturalImpairments(): any {
    return this.apiService.get(HistoryConstants.API.getPTPosturalImpairments);
  }
  public getPTMovementSystemForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTMovementSystemForm);
  }
  public getPTMovementStrategiesForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTMovementStrategiesForm
    );
  }
  public getPTStabilityMobilityForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTStabilityMobilityForm);
  }
  public getPTRegulatorySystemForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTRegulatorySystemForm);
  }
  public getPTNeurometerSystemForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTNeurometerSystemForm);
  }
  public getPTMusculoskeletalSystemForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getPTMusculoskeletalSystemForm
    );
  }
  public getPTSensorySystemForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTSensorySystemForm);
  }
  public getPTCognitiveSystemForm(): any {
    return this.apiService.get(HistoryConstants.API.getPTCognitiveSystemForm);
  }
  public getNICHQVanderbiltADHDParentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getNICHQVanderbiltADHDParentForm
    );
  }
  public getSequinFormBoardTestForm(): any {
    return this.apiService.get(HistoryConstants.API.getSequinFormBoardTestForm);
  }
  public getChildhoodAutismRatingScaleForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getChildhoodAutismRatingScaleForm
    );
  }
  public getVinelandSocialMaturityScaleForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getVinelandSocialMaturityScaleForm
    );
  }
  public getGeselsDrawingTestofintelligenceForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getGeselsDrawingTestofintelligenceForm
    );
  }
  public getMalinIntelligenceScaleforIndianChildrenForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getMalinIntelligenceScaleforIndianChildrenForm
    );
  }
  public getDevelopmentalProfileForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getDevelopmentalProfileForm
    );
  }
  public getChildBehaviorChecklistForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getChildBehaviorChecklistForm
    );
  }
  public getConnersParentRatingScaleForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getConnersParentRatingScaleForm
    );
  }
  public getRavenStandardProgressiveMatricesForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getRavenStandardProgressiveMatricesForm
    );
  }
  public getReceptiveLanguageAssessmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getReceptiveLanguageAssessmentForm
    );
  }
  public getExpressiveLanguageAssessmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getExpressiveLanguageAssessmentForm
    );
  }
  public getStutteringAssessmentForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getStutteringAssessmentForm
    );
  }
  public getSpecialEdassessmenttwoyearsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpecialEdassessmenttwoyearsForm
    );
  }
  public getSpecialEdassessmentsevenyearsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpecialEdassessmentsevenyearsForm
    );
  }
  public getSpecialEdassessmentfouryearsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpecialEdassessmentfouryearsForm
    );
  }
  public getSpecialEdassessmentthreefouryearsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpecialEdassessmentthreefouryearsForm
    );
  }
  public getSpecialEdassessmentthreeyearsForm(): any {
    return this.apiService.get(
      HistoryConstants.API.getSpecialEdassessmentthreeyearsForm
    );
  }
  public getSTOroperipheralExamForm(): any {
    return this.apiService.get(HistoryConstants.API.getSTOroperipheralExamForm);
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
  public submitServicesForm(data: any): any {
    return this.apiService.post(HistoryConstants.API.submitServicesForm, data);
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
}
