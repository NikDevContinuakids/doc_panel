import { Component, OnInit } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { forkJoin } from 'rxjs';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-patient-report',
  templateUrl: './patient-report.component.html',
  styleUrls: ['./patient-report.component.scss'],
})
export class PatientReportComponent implements OnInit {
showSpinner=false
showVisitReasonData=false;
showPastHistoryData=false;
showPrenatalHistoryData=false;
showPatientBirthHistoryData=false;
showDevelopmentalHistoryData=false;
showSpeechDevelopmentHistoryData=false;
showsocialhistoryData=false;
showMedicalhistoryData=false;
showFamilyhistoryData=false;
showEducationhistoryData=false;
  patientData;
  vinelandReportData;
  childHoodReportData;
  indianScaleReportData;
  sequinFormTestReportData;
  ravenStandardProgressiveReportData;
  gesselTestIntelligenceReportData;
  developmentProfileReportData;
  perceptualReportData;
  wechslerReportData;
  AID;
  showChildhood = false;
  showVineland = false;
  showIndianScale = false;
  showSeguinForm = false;
  showRavenStandard = false;
  showDevelopment = false;
  showGessel = false;
  showPerceptual = false;
  showWechsler = false;
  showchildchecklist = false;
  showchildAnxietyReport = false;
  patientDetails;
  socialAge;
  socialQuotient;
  comments;
  relatingToPeople;
  imitation;
  emotionalResponse;
  bodyUse;
  objectUse;
  adaptationToChange;
  visualResponse;
  listeningResponse;
  testSmellUse;
  fearOfNervousness;
  verbalCommunication;
  nonVervbalCommunication;
  activityLevel;
  consistencyResponse;
  generalImpression;
  concludingRemark;
  patientName;
  age;
  dob;
  gender;
  address;
  phoneNumber;
  email;
  date;
  doctorName;
  gessellMentalAge;
  gesselIQ;
  gesselMentalAgeMonths;
  gesselMentalAgeYears;
  gesselIQOf;
  gesselDepicting;
  indianScaleSocialReciprocity;
  indianScaleSocialResponsiveness;
  indianScaleSpeechLanguageAndCommunication;
  indianScaleBehaviourPatterns;
  indianScaleSensoryAspects;
  indianScaleCognitiveComponent;
  indianScaleFinalComment;
  seguinMentalAge;
  seguinIQ;
  seguinShortestTime;
  seguinTotalTime;
  seguinCorrespondsMentalAge;
  seguinIntellectualFunctioning;
  ravenRawScore;
  ravenPecentile;
  ravenGrade;
  ravenDescription;
  ravenCorrespondsTo;
  PhysicalAgeEquivalent: any;
  VisitReasonData;
  PastHistoryData;
  STArticulationVoiceData;
  STVerbalCommunicationReportData;
  STNonVerbalCommunicationData;
  VitalsExamData;
  GeneralExamData;
  PhysicalCategory: any;
  PhysicalScore: any;
  SocialEquivalent: any;
  SocialScore: any;
  SocialCategory: any;
  DSMVADHDCriteriaReportData
  DSMVASDCriteriaReportData
  SocialResponsivenessScaleReportData
  GeneralAgeEquivalent: any;
  GeneralDevCategory: any;
  GeneralDevScore: any;
  AdaptiveBehaviorAgeEquivalent: any;
  AdaptiveBehaviorCategory: any;
  AdaptiveBehaviorScore: any;
  CognitiveAgeEquivalent: any;
  CognitiveCategory: any;
  CognitiveScore: any;
  CommAgeEquivalent: any;
  CommCategory: any;
  CommStandardScore: any;
  Arithmetic: any;
  ArithmeticComments: any;
  VisualDiscr: any;
  VisualDiscrComments: any;
  VisualMemoryTest: any;
  VisualMemoryTestComments: any;
  AuditoryMemory: any;
  AuditoryMemoryComments: any;
  Attention: any;
  AttentionComments: any;
  DoubleNumCancel: any;
  DoubleNumCancelComments: any;
  Language: any;
  LanguageComments: any;
  Reading: any;
  ReadingComments: any;
  Comprehension: any;
  ComprehensionComments: any;
  Spelling: any;
  SpellingComments: any;
  WritingAndCopy: any;
  WritingAndCopyComments: any;
  WritingSkills: any;
  WritingSkillsComments: any;
  ExpressiveWriting: any;
  ExpressiveWritingComments: any;
  Copying: any;
  CopyingComments: any;
  SubsetScore: any;
  ReadCompStandardScore: any;
  ReadCompConfidenceInterval: any;
  ReadCompPercentileRank: any;
  ReadCompGradeEquivalent: any;
  WordReadStandardScore: any;
  WordReadConfidence: any;
  WordReadPercentileRank: any;
  WordReadGradeEquivalent: any;
  EssayCompStandardScore: any;
  EssayCompConfidence: any;
  EssayCompPercentileRank: any;
  EssayCompGradeEquivalent: any;
  NumOperStandardScore: any;
  NumOperConfidence: any;
  NumOperPercentileRank: any;
  NumOperGradeEquivalent: any;
  SpelStandardScore: any;
  SpelConfidence: any;
  SpelPercentileRank: any;
  SpelGradeEquivalent: any;
  Comment: any;
  MathematicsComment: any;
  WrittenExpComment: any;
  childchecklistReportData: any;
  childAnxietyReportData: any;
  houseTreePersonTestReportData: any;
  humanDrwaingTestReportData: any;
  dsmvReportData: any;
  epidemiologicalReportData: any;
  malinIntelligenceReportData: any;
  NICHQVanderbiltReportData: any;
  malinIntelligenceReport=false;
  AnxiousScores: any;
  AnxiousTscore: any;
  AnxiousRange: any;
  WithdrawnScores: any;
  WithdrawnTscore: any;
  WithdrawnRange: any;
  SomaticComplaintScores: any;
  SomaticComplaintTscore: any;
  SomaticComplaintRange: any;
  SocialProblemScores: any;
  SocialProblemRange: any;
  ThoughtProblemScore: any;
  ThoughtProblemTscore: any;
  ThoughtProblemRange: any;
  AttentionProblemScore: any;
  AttentionProblemTscore: any;
  AttentionProblemRange: any;
  RuleBreakingBehaviorScore: any;
  RuleBreakingBehaviorTscore: any;
  RuleBreakingBehaviorRange: any;
  AggressiveBehaviorScores: any;
  AggressiveBehaviorTscore: any;
  AggressiveBehaviorRange: any;
  Comments: any;
  SocialProblemTscore: any;
  PanicDisorderScore: any;
  GeneralizedAnxietyDisorderScore: any;
  SeparationAnxietyDisorderScore: any;
  SocialAnxietyDisorderScore: any;
  SchoolAvoidanceScore: any;
  AnxietyDisorderScore: any;
  anxietyComment: any;
  houseTreePersonTestReport= false;
  houseTreePersonTestComment;
  humanDrwaingTestReport=false;
  dsmvReport=false;
  ACriteria: any;
  ACriteriaComment: any;
  BCriteria: any;
  BCriteriaComment: any;
  CCriteria: any;
  CCriteriaComment: any;
  DCriteria: any;
  DCriteriaComment: any;
  Question5: any;
  Question5Comment: any;
  Question6: any;
  Question6Comment: any;
  Question7: any;
  Question7Comment: any;
  epidemiologicalReport=false;
  NotAtAllScore: any;
  ALittleScore: any;
  SomeScore: any;
  ALotScore: any;
  TotalRawScore: any;
  epidemiologicalComment: any;
  InformationTestScores: any;
  PictureTestScores: any;
  GeneralTestScores: any;
  BlockDesignTestScores: any;
  ArithmeticTestScores: any;
  ObjectScores: any;
  VocabularyTestScores: any;
  MazeTestScores: any;
  AnalogiesScores: any;
  CodingScores: any;
  VQ: any;
  PQ: any;
  FullScaleIQ: any;
  malinComment: any;
  NICHQVanderbiltReport=false;
  InattentionScore: any;
  HyperactivityScore: any;
  CombinedScore: any;
  OppositionalScore: any;
  ConductScore: any;
  AnxietyScore: any;
  doctorHeaderName;
getFollowUpDateData;
SessionNotesReportData;
ProvisionalDiagnosisReportData;
showFollowUpDateData;
showSessionNotes=false;
showProvisionalDiagnosis=false;
VisitReasonReportData;
PastHistoryReportData;
PrenatalHistoryReportData;
PatientBirthHistoryReportData;
DevelopmentalHistoryReportData;
SpeechDevelopmentHistoryReportData;
socialhistoryReportData;
medicalhistoryReportData;
familyhistoryReportData;
educationhistoryReportData;
PrenatalHistoryData;
PatientBirthHistoryData;
DevelopmentalHistoryData;
SpeechDevelopmentHistoryData;
socialhistoryData;
medicalhistoryData;
familyhistoryData;
educationhistoryData;
GeneralExamReportData;
VitalsExamReportData;
SystemicExamReportData;
STOroperipheralExamData;
STArticulationSpeechIntelligibilityReportData;
STArticulationVoiceReportData;
CognitivePrerequitesReportData;
STVerbalCommunicationData;
STNonVerbalCommunicationReportData;
OTEquilibriumCoordinationReportData;
OTCognitionAndPerceptionReportData;
OTSensoryExamReportData;
OTSensoryProfileReportData;
AddtionalinfoReportData;
PTFunctionalAbilitiesReportData;
PTFunctionalLimitationsReportData;
PTPosturalSystemBOSReportData;
PTPosturalSystemCOMReportData;
PTAnticipatoryControlReportData;
PTPosturalCounterbalanceReportData;
PTPosturalSystemImpairmentsReportData;
PTMovementSystemReportData;
PTMovementStrategiesReportData;
PTMovementSystemImpairmentReportData;
PTRegulatorySystemReportData;
PTMusculoskeletalSystemReportData;
PTRangeSpeedofMovementReportData;
STOroperipheralData;
STArticulationSpeechIntelligibilityData;
OTEquilibriumCoordinationData;
OTCognitionAndPerceptionData;
OTSensoryExamData;
OTSensoryProfileData;
PTFunctionalAbilitiesData;
PTFunctionalLimitationsData;
PTPosturalSystemBOSData;
PTPosturalSystemCOMData;
PTAnticipatoryControlData;
PTPosturalCounterbalanceData;
PTPosturalSystemImpairmentsData;
PTMovementSystemData;
PTMovementStrategiesData;
PTMovementSystemImpairmentData;
PTRegulatorySystemData;
PTMusculoskeletalSystemData;
PTRangeSpeedofMovementData;
OTHandFunctionsReportData;
OTNonEquilibriumCoordinationReportData;
PTPosturalSystemAlignmentReportData;
PTStabilityMobilityReportData;
PTNeurometerSystemReportData;
PTSensorySystemReportData;
PTCognitiveSystemReportData;
ReceptiveLanguageAssessmentReportData;
ExpressiveLanguageAssessmentReportData;
ConnersParentRatingScaleReportData;
SpecialEdassessmenttwoyearsReportData;
SpecialEdassessmentthreeyearsData
SpecialEdassessmentthreeyearsReportData;
SpecialEdassessmentthreefouryearsReportData;
SpecialEdassessmentfouryearsReportData;
SpecialEdassessmentsevenyearsReportData;
OTHandFunctionsData;
PTStabilityMobilityData;
PTNeurometerSystemData;
PTSensorySystemData;
PTCognitiveSystemData;
ReceptiveLanguageAssessmentData;
ExpressiveLanguageAssessmentData;
ConnersParentRatingScaleData;
SpecialEdassessmenttwoyearsData;
SpecialEdassessmentthreefouryearsData;
OTNonEquilibriumCoordinationData;
PTPosturalSystemAlignmentData;
SpecialEdassessmentfouryearsData;
SpecialEdassessmentsevenyearsData;
CognitivePrerequitesData
showSTOroperipheralExamData=false;
showSTArticulationSpeechIntelligibilityData=false;
showSTArticulationVoiceData=false;
showSTVerbalCommunicationData=false;
showSTNonVerbalCommunicationReportData=false;
showOTEquilibriumCoordinationData=false;
showOTCognitionAndPerceptionReportData=false;
showOTSensoryExamData=false;
showOTSensoryProfileData=false;
showPTFunctionalAbilitiesData=false;
showAdditionalinfoData=false;
showPTFunctionalLimitationsData=false;
showPTPosturalSystemBOSData=false;
showPTPosturalSystemCOMData=false;
showPTAnticipatoryControlData=false;
showPTPosturalCounterbalanceData=false;
showPTPosturalSystemImpairmentsData=false;
showPTMovementSystemData=false;
showPTMovementStrategiesData=false;
showPTRangeSpeedofMovementData=false;
showPTMovementSystemImpairmentData=false;
showPTRegulatorySystemData=false;
showPTMusculoskeletalSystemData=false;
showVitalsExamData=false;
showGeneralExamData=false;
showSystemicExamData=false;
showOTHandFunctionsData=false;
showOTNonEquilibriumCoordinationData=false;
showPTPosturalSystemAlignmentData=false;
showPTStabilityMobilityData=false;
showPTNeurometerSystemData=false;
showPTSensorySystemData=false;
showPTCognitiveSystemData=false;
showReceptiveLanguageAssessmentData=false;
showExpressiveLanguageAssessmentData=false;
showConnersParentRatingScaleData=false;
showSpecialEdassessmenttwoyearsData=false;
showSpecialEdassessmentthreefouryearsData=false;
showSpecialEdassessmentfouryearsData=false;
showSpecialEdassessmentsevenyearsData=false;
showSpecialEdassessmentthreeyearsData=false;
showDSMVADHDCriteria=false;
showDSMVASDCriteriaData=false;
showSocialResponsivenessScale=false;
DSMVADHDCriteriaData;
DSMVASDCriteriaData;
SocialResponsivenessScaleData;
backbutton=false;
languageExposureReportData;
ParentConcernReportData;
ProvisionalDiagnosisFormReportData;
DiagnosticFormulationsReportData;
showlanguageExposureReportData=false;
languageExposureData;
showParentConcernReportDataData=false;
ParentConcernData;
showProvisionalDiagnosisFormReportData=false;
ProvisionalDiagnosisFormData;
showDiagnosticFormulationsReportData=false;
DiagnosticFormulationsData;
stutteringhistoryReportData;
showStutteringhistoryReportData=false;
stutteringhistoryData;
viewStutteringAssessmentReportData;
viewPragmaticSkillsReportData;
showCognitivePrerequites=false
showStutteringAssessment=false;
showPragmaticSkillsReport=false
StutteringAssessmentData;
PragmaticSkillsData;
prescriptionDetails
  constructor(private historyservice: historyService,
    private toast: NgToastService, private location:Location,private router:Router,private doctorservice:DoctorService) {}

  ngOnInit(): void {
    debugger;
    this.AID = JSON.parse(localStorage.getItem('appointmentId'));
    // this.showprescriptionData()
    this.getAllData();
    let x=this.router.url
   x
   let test=x.split('?')
    x=test[0]
    if(x=='/doctor/doctor-appointments-details/patient-profile/patient-report'){
      this.backbutton=true
    }
  }
  patientInfo:any;
  test;
  prescriptionData;
  public columnData:any[]=[]
  public rowData:any[]=[];
  appointmentId;
  developmentalarrayData;
  showprescription=false
  // showprescriptionData(){
    

  //   let obj ={
  //     appointmentId:this.AID
  //   }
  //   this.doctorservice.getPrescriptionDtl(obj).subscribe((response)=>{
  //     this.patientInfo=response['result'][0]
  //    if(response['result'][0].Prescription[0]){
  //     this.columnData = Object.keys(response['result'][0].Prescription[0]);

  //    }else{
  //     this.columnData=[]
  //    }
  //     this.rowData = response['result'][0].Prescription;
  //     try{
  //       this.prescriptionData=this.rowData[0].MP_Prescription
  //     }catch{
  //       this.prescriptionData=''
  //     }
  //     this.test = this.patientInfo['Branch']
  //    })
     
  // }
  // getAllData(){
  //   let obj = {};
  //     obj['AID'] = this.AID;
  //   this.historyservice.viewVinelandSocialMaturityScaleReport(obj).subscribe(response=>{

  //   })
  // }
  goBack(){
    
    this.location.back();
  }
  getAllData() {
    
    let obj = {};
    obj['AID'] = this.AID;
    const patientDetails =
      this.historyservice.getPatientDetailFromAppointment(obj);
    const MiscReport =
      this.historyservice.MiscReport(obj);
    // const vinelandReport =
    //   this.historyservice.viewVinelandSocialMaturityScaleReport(obj);
    // const childHoodReport =
    //   this.historyservice.viewChildhoodAutismRatingScaleReport(obj);
    // const indianScaleReport =
    //   this.historyservice.viewIndianScaleAssessmentAutismReport(obj);
    // const sequinFormTestReport =
    //   this.historyservice.viewSequinFormBoardTestReport(obj);
    // const progressiveReport =
    //   this.historyservice.viewRavenStandardProgressiveMatricesReport(obj);
    // const testGeselsIntelligenceReport =
    //   this.historyservice.viewGeselsDrawingTestofintelligenceReport(obj);
    // const viewDevelopmentalProfileReport =
    //   this.historyservice.viewDevelopmentalProfileReport(obj);
    // const viewPerceptualAndVisualMotorAbilityReport =
    //   this.historyservice.viewPerceptualAndVisualMotorAbilityReport(obj);
    // const viewWechslerTestReport =
    //   this.historyservice.viewWechslerTestReport(obj);
    //   const childchecklistReport =
    //   this.historyservice.viewChildBehaviorChecklistReport(obj);
    //   const childAnxietyReport =
    //   this.historyservice.viewChildAnxietyRelatedDisordersReport(obj);
    //   const houseTreePersonTestReport =
    //   this.historyservice.viewHumanTreePersonTestReport(obj);
    //   const humanDrwaingTestReport =
    //   this.historyservice.viewHumanFormDrawingtestReport(obj);
    //   const dsmvReport=
    //   this.historyservice.viewDSMVCriteriaReport(obj);
    //   const epidemiologicalReport =
    //   this.historyservice.viewEpidemiologicalStudiesDepressionScaleReport(obj);
    //   const malinIntelligenceReport =
    //   this.historyservice.viewMalinIntelligenceScaleforIndianChildrenReport(obj);
    //   const NICHQVanderbiltReport =
    //   this.historyservice.viewNICHQVanderbiltADHDParentReport(obj);
     
      // const SessionNotesReport =
      // this.historyservice.SessionNotesReport(obj);
      
      // const ProvisionalDiagnosisReport =
      // this.historyservice.ProvisionalDiagnosisReport(obj);
      // const getFollowUpDate =
      // this.historyservice.getFollowUpDate(obj);
    //   const VisitReasonReport =
    //   this.historyservice.VisitReasonReport(obj);
    //   const PastHistoryReport =
    //   this.historyservice.PastHistoryReport(obj);
    //   const PrenatalHistoryReport =
    //   this.historyservice.PrenatalHistoryReport(obj);
    //   const PatientBirthHistoryReport =
    //   this.historyservice.PatientBirthHistoryReport(obj);
    //   const DevelopmentalHistoryReport =
    //   this.historyservice.DevelopmentalHistoryReport(obj);
    //   const SpeechDevelopmentHistoryReport =
    //   this.historyservice.SpeechDevelopmentHistoryReport(obj);
    //   const socialhistoryReport =
    //   this.historyservice.socialhistoryReport(obj);
    //   const medicalhistoryReport =
    //   this.historyservice.medicalhistoryReport(obj);
    //   const familyhistoryReport =
    //   this.historyservice.familyhistoryReport(obj);
    //   const educationhistoryReport =
    //   this.historyservice.educationhistoryReport(obj);
    //   const VitalsExamReport =
    //   this.historyservice.VitalsExamReport(obj);
    //   const GeneralExamReport =
    //   this.historyservice.GeneralExamReport(obj);
      
    //   const SystemicExamReport =
    //   this.historyservice.SystemicExamReport(obj);
    //   const STOroperipheralExam =
    //   this.historyservice.STOroperipheralExam(obj);
    //   const STArticulationSpeechIntelligibilityReport =
    //   this.historyservice.STArticulationSpeechIntelligibilityReport(obj);
    //   const STArticulationVoiceReport =
    //   this.historyservice.STArticulationVoiceReport(obj);
    //   const CognitivePrerequitesReport =
    //   this.historyservice.CognitivePrerequitesReport(obj);
    //   const STVerbalCommunication =
    //   this.historyservice.STVerbalCommunication(obj);
    //   const STNonVerbalCommunicationReport =
    //   this.historyservice.STNonVerbalCommunicationReport(obj);
    //   const OTEquilibriumCoordinationReport =
    //   this.historyservice.OTEquilibriumCoordinationReport(obj);
    //   const OTCognitionAndPerceptionReport =
    //   this.historyservice.OTCognitionAndPerceptionReport(obj);
    //   const OTSensoryExamReport =
    //   this.historyservice.OTSensoryExamReport(obj);
    //   const OTSensoryProfileReport =
    //   this.historyservice.OTSensoryProfileReport(obj);
    //   const AddtionalinfoReport =
    //   this.historyservice.AddtionalinfoReport(obj);
    //   const PTFunctionalAbilitiesReport =
    //   this.historyservice.PTFunctionalAbilitiesReport(obj);
    //   const PTFunctionalLimitationsReport =
    //   this.historyservice.PTFunctionalLimitationsReport(obj);
    //   const PTPosturalSystemBOSReport =
    //   this.historyservice.PTPosturalSystemBOSReport(obj);
    //   const PTPosturalSystemCOMReport =
    //   this.historyservice.PTPosturalSystemCOMReport(obj);
    //   const PTAnticipatoryControlReport =
    //   this.historyservice.PTAnticipatoryControlReport(obj);
    //   const PTPosturalCounterbalanceReport =
    //   this.historyservice.PTPosturalCounterbalanceReport(obj);
    //   const PTPosturalSystemImpairmentsReport =
    //   this.historyservice.PTPosturalSystemImpairmentsReport(obj);
    //   const PTMovementSystemReport =
    //   this.historyservice.PTMovementSystemReport(obj);
    //   const PTMovementStrategiesReport =
    //   this.historyservice.PTMovementStrategiesReport(obj);
    //   const PTMovementSystemImpairmentReport =
    //   this.historyservice.PTMovementSystemImpairmentReport(obj);
    //   const PTRegulatorySystemReport =
    //   this.historyservice.PTRegulatorySystemReport(obj);
    //   const PTMusculoskeletalSystemReport =
    //   this.historyservice.PTMusculoskeletalSystemReport(obj);
    //   const PTRangeSpeedofMovementReport =
    //   this.historyservice.PTRangeSpeedofMovementReport(obj);
    //   const OTHandFunctionsReport =
    //   this.historyservice.OTHandFunctionsReport(obj);
    //   const OTNonEquilibriumCoordinationReport =
    //   this.historyservice.OTNonEquilibriumCoordinationReport(obj);
    //   const PTPosturalSystemAlignmentReport =
    //   this.historyservice.PTPosturalSystemAlignmentReport(obj);
    //   const PTStabilityMobilityReport =
    //   this.historyservice.PTStabilityMobilityReport(obj);
    //   const PTNeurometerSystemReport =
    //   this.historyservice.PTNeurometerSystemReport(obj);
    //   const PTSensorySystemReport =
    //   this.historyservice.PTSensorySystemReport(obj);
    //   const PTCognitiveSystemReport =
    //   this.historyservice.PTCognitiveSystemReport(obj);
    //   const ReceptiveLanguageAssessmentReport =
    //   this.historyservice.ReceptiveLanguageAssessmentReport(obj);
    //   const ExpressiveLanguageAssessmentReport =
    //   this.historyservice.ExpressiveLanguageAssessmentReport(obj);
    //   const ConnersParentRatingScaleReport =
    //   this.historyservice.ConnersParentRatingScaleReport(obj);
    //   const SpecialEdassessmenttwoyearsReport =
    //   this.historyservice.SpecialEdassessmenttwoyearsReport(obj);
    //   const SpecialEdassessmentthreeyearsReport =
    //   this.historyservice.SpecialEdassessmentthreeyearsReport(obj);
    //   const SpecialEdassessmentthreefouryearsReport =
    //   this.historyservice.SpecialEdassessmentthreefouryearsReport(obj);
    //   const SpecialEdassessmentfouryearsReport =
    //   this.historyservice.SpecialEdassessmentfouryearsReport(obj);
    //   const SpecialEdassessmentsevenyearsReport =
    //   this.historyservice.SpecialEdassessmentsevenyearsReport(obj);
    //   const DSMVASDCriteriaReport =
    //   this.historyservice.DSMVASDCriteriaReport(obj);
    //   const languageExposureReport =
    //   this.historyservice.languageExposureReport(obj);
    //   const ParentConcernReport =
    //   this.historyservice.ParentConcernReport(obj);
    //   const ProvisionalDiagnosisFormReport =
    //   this.historyservice.ProvisionalDiagnosisFormReport(obj);
      // const DiagnosticFormulationsReport =
      // this.historyservice.DiagnosticFormulationsReport(obj);
      const HistoryReport =
      this.historyservice.HistoryReport(obj);
      const SpeechTherapy =
      this.historyservice.SpeechTherapy(obj);
      const OccupationalTherapy =
      this.historyservice.OccupationalTherapy(obj);
      const PhysicalTherapy1 =
      this.historyservice.PhysicalTherapy1(obj);
      const PhysicalTherapy2 =
      this.historyservice.PhysicalTherapy2(obj);
      const SpecialEducation =
      this.historyservice.SpecialEducation(obj);
      const LanguageAssessment1 =
      this.historyservice.LanguageAssessment1(obj);
      const LanguageAssessment2 =
      this.historyservice.LanguageAssessment2(obj);
      const Examination1 =
      this.historyservice.Examination1(obj);
      const Examination2 =
      this.historyservice.Examination2(obj);
      
     
      this.showSpinner=true
      
    forkJoin([
//       patientDetails,
//       vinelandReport,
//       childHoodReport,
//       indianScaleReport,
//       sequinFormTestReport,
//       progressiveReport,
//       testGeselsIntelligenceReport,
//       viewDevelopmentalProfileReport,
//       viewPerceptualAndVisualMotorAbilityReport,
//       viewWechslerTestReport,
//       childchecklistReport,
//       childAnxietyReport,
//       houseTreePersonTestReport,
//       humanDrwaingTestReport,
//       dsmvReport,
//       epidemiologicalReport,
//       malinIntelligenceReport,
//       NICHQVanderbiltReport,
 
//       VisitReasonReport,
//       PastHistoryReport,
//       PrenatalHistoryReport,
//       PatientBirthHistoryReport,
//       DevelopmentalHistoryReport,
//       SpeechDevelopmentHistoryReport,
//       socialhistoryReport,
//       medicalhistoryReport,
//       familyhistoryReport,
//       educationhistoryReport,
//       VitalsExamReport,
//       GeneralExamReport,
     
//       SystemicExamReport,
//       STOroperipheralExam,
//       STArticulationSpeechIntelligibilityReport,
//       STArticulationVoiceReport,
//       CognitivePrerequitesReport,
//       STVerbalCommunication,
//       STNonVerbalCommunicationReport,
// OTEquilibriumCoordinationReport,
// OTCognitionAndPerceptionReport,
// OTSensoryExamReport,
// OTSensoryProfileReport,
// AddtionalinfoReport,
// PTFunctionalAbilitiesReport,
// PTFunctionalLimitationsReport,
// PTPosturalSystemBOSReport,
// PTPosturalSystemCOMReport,
// PTAnticipatoryControlReport,
// PTPosturalCounterbalanceReport,
// PTPosturalSystemImpairmentsReport,
// PTMovementSystemReport,
// PTMovementStrategiesReport,
// PTMovementSystemImpairmentReport,
// PTRegulatorySystemReport,
// PTMusculoskeletalSystemReport,
// PTRangeSpeedofMovementReport,
// OTHandFunctionsReport,
// OTNonEquilibriumCoordinationReport,
// PTPosturalSystemAlignmentReport,
// PTStabilityMobilityReport,
// PTNeurometerSystemReport,
// PTSensorySystemReport,
// PTCognitiveSystemReport,
// ReceptiveLanguageAssessmentReport,
// ExpressiveLanguageAssessmentReport,
// ConnersParentRatingScaleReport,
// SpecialEdassessmenttwoyearsReport,
// SpecialEdassessmentthreeyearsReport,
// SpecialEdassessmentthreefouryearsReport,
// SpecialEdassessmentfouryearsReport,
// SpecialEdassessmentsevenyearsReport,
// DSMVASDCriteriaReport,
// languageExposureReport,
// ParentConcernReport,
// ProvisionalDiagnosisFormReport,
// DiagnosticFormulationsReport,
// patientDetails,
MiscReport,
HistoryReport,
SpeechTherapy,
OccupationalTherapy,
PhysicalTherapy1,
PhysicalTherapy2,
SpecialEducation,
LanguageAssessment1,
LanguageAssessment2,
Examination1,
Examination2,
// SessionNotesReport,
// ProvisionalDiagnosisReport,
// getFollowUpDate
      
    ]).subscribe((response: any) => {
      debugger;
      this.showSpinner=false
      this.patientData = response[0].result['getPatientDetailFromAppointment'];
      this.SessionNotesReportData = response[0].result['SessionNotesReport'];
      this.ProvisionalDiagnosisReportData = response[0].result['ProvisionalDiagnosisReport'];
      this.getFollowUpDateData = response[0].result['getFollowUpDate'];
      this.prescriptionDetails = response[0].result['getPrescriptionDtl'];
    
      
      this.VisitReasonReportData = response[1].result['VisitReasonReport'];
      this.PastHistoryReportData = response[1].result['PastHistoryReport'];
      this.PrenatalHistoryReportData = response[1].result['PrenatalHistoryReport'];
      this.PatientBirthHistoryReportData = response[1].result['PatientBirthHistoryReport'];
      this.DevelopmentalHistoryReportData = response[1].result['DevelopmentalHistoryReport'];
      this.SpeechDevelopmentHistoryReportData = response[1].result['SpeechDevelopmentHistoryReport'];
      this.socialhistoryReportData = response[1].result['socialhistoryReport'];
      this.medicalhistoryReportData = response[1].result['medicalhistoryReport'];
      this.familyhistoryReportData = response[1].result['familyhistoryReport'];
      this.educationhistoryReportData = response[1].result['educationhistoryReport'];
      this.STOroperipheralExamData = response[2].result['STOroperipheralExam'];
      this.STArticulationSpeechIntelligibilityReportData = response[2].result['STArticulationSpeechIntelligibilityReport'];
      this.STArticulationVoiceReportData = response[2].result['STArticulationVoiceReport'];
      this.STVerbalCommunicationData = response[2].result['STVerbalCommunication'];
      this.STNonVerbalCommunicationReportData = response[2].result['STNonVerbalCommunicationReport'];
      this.ReceptiveLanguageAssessmentReportData = response[2].result['ReceptiveLanguageAssessmentReport'];
      this.ExpressiveLanguageAssessmentReportData = response[2].result['ExpressiveLanguageAssessmentReport'];
      this.DiagnosticFormulationsReportData = response[2].result['DiagnosticFormulationsReport'];
      this.ProvisionalDiagnosisFormReportData = response[2].result['ProvisionalDiagnosisFormReport'];
      this.ParentConcernReportData = response[2].result['ParentConcernReport'];
      this.languageExposureReportData = response[2].result['languageExposureReport'];
      this.stutteringhistoryReportData = response[2].result['stutteringhistoryReport'];
      this.OTHandFunctionsReportData = response[3].result['OTHandFunctionsReport'];
      this.OTNonEquilibriumCoordinationReportData = response[3].result['viewOTNonEquilibriumCoordinationForm'];
      this.OTEquilibriumCoordinationReportData = response[3].result['OTEquilibriumCoordinationReport'];
      this.OTCognitionAndPerceptionReportData = response[3].result['OTCognitionAndPerceptionReport'];
      this.OTSensoryExamReportData = response[3].result['OTSensoryExamReport'];
      this.OTSensoryProfileReportData = response[3].result['OTSensoryProfileReport'];
      this.AddtionalinfoReportData = response[3].result['AddtionalinfoReport'];
      this.PTFunctionalAbilitiesReportData = response[4].result['PTFunctionalAbilitiesReport'];
      this.PTFunctionalLimitationsReportData = response[4].result['PTFunctionalLimitationsReport'];
      this.PTPosturalSystemAlignmentReportData = response[4].result['PTPosturalSystemAlignmentReport'];
      this.PTPosturalSystemBOSReportData = response[4].result['PTPosturalSystemBOSReport'];
      this.PTPosturalSystemCOMReportData = response[4].result['PTPosturalSystemCOMReport'];
      this.PTAnticipatoryControlReportData = response[4].result['PTAnticipatoryControlReport'];
      this.PTPosturalCounterbalanceReportData = response[4].result['PTPosturalCounterbalanceReport'];
      this.PTPosturalSystemImpairmentsReportData = response[4].result['viewPTPosturalSystemImpairments'];
      this.PTMovementSystemReportData = response[4].result['PTMovementSystemReport'];
      this.PTMovementStrategiesReportData = response[4].result['PTMovementStrategiesReport'];
      this.PTRangeSpeedofMovementReportData = response[5].result['PTRangeSpeedofMovementReport'];
      this.PTStabilityMobilityReportData = response[5].result['PTStabilityMobilityReport'];
      this.PTMovementSystemImpairmentReportData = response[5].result['PTMovementSystemImpairmentReport'];
      this.PTRegulatorySystemReportData = response[5].result['PTRegulatorySystemReport'];
      this.PTNeurometerSystemReportData = response[5].result['PTNeurometerSystemReport'];
      this.PTMusculoskeletalSystemReportData = response[5].result['PTMusculoskeletalSystemReport'];  
      this.PTSensorySystemReportData = response[5].result['PTSensorySystemReport'];
      this.PTCognitiveSystemReportData = response[5].result['PTCognitiveSystemReport'];
      this.SpecialEdassessmenttwoyearsReportData = response[6].result['SpecialEdassessmenttwoyearsReport'];
      this.SpecialEdassessmentthreeyearsReportData = response[6].result['SpecialEdassessmentthreeyearsReport'];
      this.SpecialEdassessmentthreefouryearsReportData = response[6].result['SpecialEdassessmentthreefouryearsReport'];
      this.SpecialEdassessmentfouryearsReportData = response[6].result['SpecialEdassessmentfouryearsReport'];
      this.SpecialEdassessmentsevenyearsReportData = response[6].result['SpecialEdassessmentsevenyearsReport'];
      this.SystemicExamReportData = response[7].result['SystemicExamReport'];
      this.NICHQVanderbiltReportData = response[7].result['viewNICHQVanderbiltADHDParentReport'];
      this.sequinFormTestReportData = response[7].result['viewSequinFormBoardTestReport'];
      this.CognitivePrerequitesReportData = response[7].result['CognitivePrerequitesReport'];
      this.childHoodReportData = response[7].result['viewChildhoodAutismRatingScaleReport'];
      this.vinelandReportData = response[7].result['viewVinelandSocialMaturityScaleReport'];
      this.gesselTestIntelligenceReportData = response[7].result['viewGeselsDrawingTestofintelligenceReport'];
      this.malinIntelligenceReportData = response[8].result['viewMalinIntelligenceScaleforIndianChildrenReport'];

      this.developmentProfileReportData = response[8].result['viewDevelopmentalProfileReport'];
      this.childchecklistReportData = response[8].result['viewChildBehaviorChecklistReport'];
      this.ConnersParentRatingScaleReportData = response[8].result['ConnersParentRatingScaleReport'];
      this.ravenStandardProgressiveReportData = response[8].result['viewRavenStandardProgressiveMatricesReport'];
      this.viewStutteringAssessmentReportData = response[8].result['viewStutteringAssessmentReport'];
      this.viewPragmaticSkillsReportData = response[8].result['viewPragmaticSkillsReport'];
      this.VitalsExamReportData = response[9].result['VitalExamReport'];
      this.GeneralExamReportData = response[9].result['GeneralExamReport'];
      this.indianScaleReportData = response[9].result['viewIndianScaleAssessmentAutismReport'];
      this.perceptualReportData = response[9].result['viewPerceptualAndVisualMotorAbilityReport'];
      this.wechslerReportData = response[9].result['viewWechslerTestReport'];
      this.humanDrwaingTestReportData = response[9].result['viewHumanFormDrawingtestReport'];
      this.houseTreePersonTestReportData = response[9].result['viewHumanTreePersonTestReport'];
      this.childAnxietyReportData = response[10].result['viewChildAnxietyRelatedDisordersReport'];
      this.dsmvReportData = response[10].result['viewDSMVCriteriaReport'];
      this.epidemiologicalReportData = response[10].result['viewEpidemiologicalStudiesDepressionScaleReport'];
      this.DSMVADHDCriteriaReportData = response[10].result['DSMVADHDCriteriaReport'];
      this.DSMVASDCriteriaReportData = response[10].result['DSMVASDCriteriaReport'];
      this.SocialResponsivenessScaleReportData = response[10].result['SocialResponsivenessScaleReport'];


     
      // this.vinelandReportData = response[1].result;
     

      

      
      
      

      
     

     
      
      
      
     
      
      if(this.patientData.length>0){
        this.patientDetails=this.patientData[0]

      }
     
      this.patientName = this.patientDetails.Patient;
      this.age = this.patientDetails.Patient;
      this.dob = this.patientDetails.DOB;
      
      if(this.dob){
        this.dob=this.dob.substring(4,16)
        const dateOfBirth = new Date(this.dob); // Convert the date of birth string to a Date object
        const today = new Date(); // Get the current date
        
        let year = today.getFullYear() - dateOfBirth.getFullYear(); 
        let monthDiff = today.getMonth() - dateOfBirth.getMonth();
        let dayDiff = today.getDate() - dateOfBirth.getDate();
        if (dayDiff < 0) {
          monthDiff--; // Decrement the month difference
          const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
          dayDiff += daysInLastMonth; // Add the days of the last month
      }
      
      if (monthDiff < 0) {
          year--; // Decrement the year
          monthDiff += 12; // Add 12 months to the negative month difference
      }
        this.age=year+'Y '+monthDiff +'M '+dayDiff+'D'
      }
      this.gender = this.patientDetails.Gender;
      this.address = this.patientDetails.Address;
      this.phoneNumber = this.patientDetails.Mobile;
      this.email = this.patientDetails.Email;
      this.date = this.patientDetails.date;
      this.doctorName = this.patientDetails['Doctor Name'];
      if(this.doctorName.includes('Dr. Himani') || this.doctorName.includes('Dr. Puja')){
        this.doctorHeaderName='Name of Doctor'
      }else{
        this.doctorHeaderName='Name of Therapist'
      }
      if (this.VisitReasonReportData.length>0) {
        this.showVisitReasonData=true
        this.VisitReasonData=this.VisitReasonReportData[0]

      }
      if (this.PastHistoryReportData.length>0) {
        this.PastHistoryData=this.PastHistoryReportData[0]
        this.showPastHistoryData=true
      }
      if (this.PrenatalHistoryReportData.length>0) {
        this.showPrenatalHistoryData=true
        this.PrenatalHistoryData=this.PrenatalHistoryReportData[0]
      }
    
      if (this.PatientBirthHistoryReportData.length >0) {
        this.showPatientBirthHistoryData=true
        this.PatientBirthHistoryData=this.PatientBirthHistoryReportData[0]
      }
      if (this.DevelopmentalHistoryReportData.length >0) {
        this.showDevelopmentalHistoryData=true
        this.DevelopmentalHistoryData=this.DevelopmentalHistoryReportData[0]
      }
      if (this.SpeechDevelopmentHistoryReportData.length > 0) {
       this.showSpeechDevelopmentHistoryData=true
        this.SpeechDevelopmentHistoryData=this.SpeechDevelopmentHistoryReportData[0]
      }
      if (this.socialhistoryReportData.length > 0) {
        this.showsocialhistoryData=true
        this.socialhistoryData=this.socialhistoryReportData[0]
      }
      if (this.medicalhistoryReportData.length > 0) {
       this.showMedicalhistoryData=true
        this.medicalhistoryData=this.medicalhistoryReportData[0]
      }
      if (this.familyhistoryReportData.length > 0) {
       this.showFamilyhistoryData=true
        this.familyhistoryData=this.familyhistoryReportData[0]
      }
      if (this.educationhistoryReportData.length > 0) {
       this.showEducationhistoryData=true
        this.educationhistoryData=this.educationhistoryReportData[0]
      }
       if (this.STOroperipheralExamData.length>0) {
        this.showSTOroperipheralExamData=true
        this.STOroperipheralData=this.STOroperipheralExamData[0]
      }
      if (this.STArticulationSpeechIntelligibilityReportData.length>0) {
        this.showSTArticulationSpeechIntelligibilityData=true
        this.STArticulationSpeechIntelligibilityData=this.STArticulationSpeechIntelligibilityReportData[0]
      }
      if (this.STArticulationVoiceReportData.length>0) {
        this.showSTArticulationVoiceData=true
        this.STArticulationVoiceData=this.STArticulationVoiceReportData[0]
      }
      if (this.STVerbalCommunicationData.length>0) {
        this.showSTVerbalCommunicationData=true
        this.STVerbalCommunicationReportData=this.STVerbalCommunicationData[0]
      }
      if (this.STNonVerbalCommunicationReportData.length>0) {
        this.showSTNonVerbalCommunicationReportData=true
        this.STNonVerbalCommunicationData=this.STNonVerbalCommunicationReportData[0]
      }
      if (this.ReceptiveLanguageAssessmentReportData.length>0) {
        this.showReceptiveLanguageAssessmentData=true
        this.ReceptiveLanguageAssessmentData=this.ReceptiveLanguageAssessmentReportData[0]
      }
      if (this.ExpressiveLanguageAssessmentReportData.length>0) {
        this.showExpressiveLanguageAssessmentData=true
        this.ExpressiveLanguageAssessmentData=this.ExpressiveLanguageAssessmentReportData[0]
      }
        if (this.DiagnosticFormulationsReportData.length>0) {
        this.showDiagnosticFormulationsReportData=true
        this.DiagnosticFormulationsData=this.DiagnosticFormulationsReportData[0]
      }
      if (this.ProvisionalDiagnosisFormReportData.length>0) {
        this.showProvisionalDiagnosisFormReportData=true
        this.ProvisionalDiagnosisFormData=this.ProvisionalDiagnosisFormReportData[0]
      }
       if (this.ParentConcernReportData.length>0) {
        this.showParentConcernReportDataData=true
        this.ParentConcernData=this.ParentConcernReportData[0]
      }
       if (this.languageExposureReportData.length>0) {
        this.showlanguageExposureReportData=true
        this.languageExposureData=this.languageExposureReportData[0]
      }
      if (this.stutteringhistoryReportData.length > 0) {
        this.showStutteringhistoryReportData=true
         this.stutteringhistoryData=this.stutteringhistoryReportData[0]
       }
      if (this.OTHandFunctionsReportData.length>0) {
        this.showOTHandFunctionsData=true
        this.OTHandFunctionsData=this.OTHandFunctionsReportData[0]
      }
      if (this.OTNonEquilibriumCoordinationReportData.length>0) {
        this.showOTNonEquilibriumCoordinationData=true
        this.OTNonEquilibriumCoordinationData=this.OTNonEquilibriumCoordinationReportData[0]
      }
      if (this.OTEquilibriumCoordinationReportData.length>0) {
        this.showOTEquilibriumCoordinationData=true
        this.OTEquilibriumCoordinationData=this.OTEquilibriumCoordinationReportData[0]
      }
      if (this.OTCognitionAndPerceptionReportData.length>0) {
        this.showOTCognitionAndPerceptionReportData=true
        this.OTCognitionAndPerceptionData=this.OTCognitionAndPerceptionReportData[0]
      }
      if (this.OTSensoryExamReportData.length>0) {
        this.showOTSensoryExamData=true
        this.OTSensoryExamData=this.OTSensoryExamReportData[0]
      }
      if (this.OTSensoryProfileReportData.length>0) {
        this.showOTSensoryProfileData=true
        this.OTSensoryProfileData=this.OTSensoryProfileReportData[0]
      }
      if (this.AddtionalinfoReportData.length>0) {
        this.showAdditionalinfoData=true
      }
      if (this.PTFunctionalAbilitiesReportData.length>0) {
        this.showPTFunctionalAbilitiesData=true
        this.PTFunctionalAbilitiesData=this.PTFunctionalAbilitiesReportData[0]
      }
      if (this.PTFunctionalLimitationsReportData.length>0) {
        this.showPTFunctionalLimitationsData=true
        this.PTFunctionalLimitationsData=this.PTFunctionalLimitationsReportData[0]
      }
      if (this.PTPosturalSystemAlignmentReportData.length>0) {
        this.showPTPosturalSystemAlignmentData=true
        this.PTPosturalSystemAlignmentData=this.PTPosturalSystemAlignmentReportData[0]
      }
      if (this.PTPosturalSystemBOSReportData.length>0) {
        this.showPTPosturalSystemBOSData=true
        this.PTPosturalSystemBOSData=this.PTPosturalSystemBOSReportData[0]
      }
      if (this.PTPosturalSystemCOMReportData.length>0) {
        this.showPTPosturalSystemCOMData=true
        this.PTPosturalSystemCOMData=this.PTPosturalSystemCOMReportData[0]
      }
      if (this.PTAnticipatoryControlReportData.length>0) {
        this.showPTAnticipatoryControlData=true
        this.PTAnticipatoryControlData=this.PTAnticipatoryControlReportData[0]
      }
      if (this.PTPosturalCounterbalanceReportData.length>0) {
        this.showPTPosturalCounterbalanceData=true
        this.PTPosturalCounterbalanceData=this.PTPosturalCounterbalanceReportData[0]
      }
      if (this.PTPosturalSystemImpairmentsReportData.length>0) {
        this.showPTPosturalSystemImpairmentsData=true
        this.PTPosturalSystemImpairmentsData=this.PTPosturalSystemImpairmentsReportData[0]
      }
      if (this.PTMovementSystemReportData.length>0) {
        this.showPTMovementSystemData=true
        this.PTMovementSystemData=this.PTMovementSystemReportData[0]
      }
      if (this.PTMovementStrategiesReportData.length>0) {
        this.showPTMovementStrategiesData=true
        this.PTMovementStrategiesData=this.PTMovementStrategiesReportData[0]
      }
     
      if (this.PTRangeSpeedofMovementReportData.length>0) {
        this.showPTRangeSpeedofMovementData=true
        this.PTRangeSpeedofMovementData=this.PTRangeSpeedofMovementReportData[0]
      }
      if (this.PTStabilityMobilityReportData.length>0) {
        this.showPTStabilityMobilityData=true
        this.PTStabilityMobilityData=this.PTStabilityMobilityReportData[0]
      }
      if (this.PTMovementSystemImpairmentReportData.length>0) {
        this.showPTMovementSystemImpairmentData=true
        this.PTMovementSystemImpairmentData=this.PTMovementSystemImpairmentReportData[0]
      }
      if (this.PTRegulatorySystemReportData.length>0) {
        this.showPTRegulatorySystemData=true
        this.PTRegulatorySystemData=this.PTRegulatorySystemReportData[0]
      }
      if (this.PTNeurometerSystemReportData.length>0) {
        this.showPTNeurometerSystemData=true
        this.PTNeurometerSystemData=this.PTNeurometerSystemReportData[0]
      }
      if (this.PTMusculoskeletalSystemReportData.length>0) {
        this.showPTMusculoskeletalSystemData=true
        this.PTMusculoskeletalSystemData=this.PTMusculoskeletalSystemReportData[0]
      }
      if (this.PTSensorySystemReportData.length>0) {
        this.showPTSensorySystemData=true
        this.PTSensorySystemData=this.PTSensorySystemReportData[0]
      }
      if (this.PTCognitiveSystemReportData.length>0) {
        this.showPTCognitiveSystemData=true
        this.PTCognitiveSystemData=this.PTCognitiveSystemReportData[0]
      }
      if (this.SpecialEdassessmenttwoyearsReportData.length>0) {
        this.showSpecialEdassessmenttwoyearsData=true
        this.SpecialEdassessmenttwoyearsData=this.SpecialEdassessmenttwoyearsReportData[0]
      }
      if (this.SpecialEdassessmentthreeyearsReportData.length>0) {
        this.showSpecialEdassessmentthreeyearsData=true
        this.SpecialEdassessmentthreeyearsData=this.SpecialEdassessmentthreeyearsReportData[0]
      }
      if (this.SpecialEdassessmentthreefouryearsReportData.length>0) {
        this.showSpecialEdassessmentthreefouryearsData=true
        this.SpecialEdassessmentthreefouryearsData=this.SpecialEdassessmentthreefouryearsReportData[0]
      }
      if (this.SpecialEdassessmentfouryearsReportData.length>0) {
        this.showSpecialEdassessmentfouryearsData=true
        this.SpecialEdassessmentfouryearsData=this.SpecialEdassessmentfouryearsReportData[0]
      }
      if (this.SpecialEdassessmentsevenyearsReportData.length>0) {
        this.showSpecialEdassessmentsevenyearsData=true
        this.SpecialEdassessmentsevenyearsData=this.SpecialEdassessmentsevenyearsReportData[0]
      }
       if (this.SystemicExamReportData.length>0) {
        this.showSystemicExamData=true
      }
      if (this.NICHQVanderbiltReportData.length > 0) {
        
        this.NICHQVanderbiltReport = true;


        this.InattentionScore = this.NICHQVanderbiltReportData[0]['Inattention Score'];
        this.HyperactivityScore = this.NICHQVanderbiltReportData[0]['Hyperactivity Score'];
        this.CombinedScore = this.NICHQVanderbiltReportData[0]['Combined Score'];
        this.OppositionalScore = this.NICHQVanderbiltReportData[0]['Oppositional Score'];
        this.ConductScore = this.NICHQVanderbiltReportData[0]['Conduct Score'];
        this.AnxietyScore = this.NICHQVanderbiltReportData[0]['Anxiety Score'];
      }
      if (this.sequinFormTestReportData.length > 0) {
        this.showSeguinForm = true;

        this.seguinMentalAge = this.sequinFormTestReportData[0]['Mental Age'];
        this.seguinIQ = this.sequinFormTestReportData[0]['IQ'];
        this.seguinShortestTime =
          this.sequinFormTestReportData[0]['Shortest Time'];
        this.seguinTotalTime = this.sequinFormTestReportData[0]['Total Time'];
        this.seguinCorrespondsMentalAge =
          this.sequinFormTestReportData[0]['Corresponds Mental Age'];
        this.seguinIntellectualFunctioning =
          this.sequinFormTestReportData[0][
            'Suggesting Intellectual Functioning'
          ];
      }
      if(this.CognitivePrerequitesReportData.length>0){
        this.showCognitivePrerequites=true
        this.CognitivePrerequitesData=this.CognitivePrerequitesReportData[0]
      }
      if (this.childHoodReportData.length > 0) {
        this.showChildhood = true;

        this.relatingToPeople =
          this.childHoodReportData[0]['Relating to People'];
        this.imitation = this.childHoodReportData[0]['Imitation'];
        this.emotionalResponse =
          this.childHoodReportData[0]['Emotional Response'];
        this.bodyUse = this.childHoodReportData[0]['Body Use'];
        this.objectUse = this.childHoodReportData[0]['Object Use'];
        this.adaptationToChange =
          this.childHoodReportData[0]['Daptation Change'];
        this.visualResponse = this.childHoodReportData[0]['Visual Response'];
        this.listeningResponse =
          this.childHoodReportData[0]['Listening Response'];
        this.testSmellUse = this.childHoodReportData[0]['Taste Smell Use'];
        this.fearOfNervousness =
          this.childHoodReportData[0]['Fear or Nervousness'];
        this.verbalCommunication = this.childHoodReportData[0]['Verbal'];
        this.nonVervbalCommunication =
          this.childHoodReportData[0]['Non Verbal'];
        this.activityLevel = this.childHoodReportData[0]['Activity Level'];
        this.consistencyResponse =
          this.childHoodReportData[0]['Consistency Response'];
        this.generalImpression =
          this.childHoodReportData[0]['General Impression'];
        this.concludingRemark =
          this.childHoodReportData[0]['Concluding Remark'];
      }
      if (this.vinelandReportData.length > 0) {
        this.showVineland = true;
        this.socialAge = this.vinelandReportData[0]['Social Age'];
        this.socialQuotient = this.vinelandReportData[0]['Social Quotient'];
        this.comments = this.vinelandReportData[0]['Observations'];
      }
      if (this.gesselTestIntelligenceReportData.length > 0) {
       
        this.showGessel = true;

        this.gessellMentalAge =
          this.gesselTestIntelligenceReportData[0]['Mental Age'];
        this.gesselIQ = this.gesselTestIntelligenceReportData[0]['IQ'];
        this.gesselMentalAgeMonths =
          this.gesselTestIntelligenceReportData[0]['Mental Age Months'];
        this.gesselMentalAgeYears =
          this.gesselTestIntelligenceReportData[0]['Mental Age Years'];
        this.gesselIQOf = this.gesselTestIntelligenceReportData[0]['IQ of'];
        this.gesselDepicting = this.gesselTestIntelligenceReportData[0]['Depicting'];
      }
      if (this.malinIntelligenceReportData.length > 0) {
       
        this.malinIntelligenceReport = true;

        this.InformationTestScores = this.malinIntelligenceReportData[0]['InformationTestScores'];
        this.PictureTestScores = this.malinIntelligenceReportData[0]['PictureTestScores'];
        this.GeneralTestScores = this.malinIntelligenceReportData[0]['GeneralTestScores'];
        this.BlockDesignTestScores = this.malinIntelligenceReportData[0]['BlockDesignTestScores'];
        this.ArithmeticTestScores = this.malinIntelligenceReportData[0]['ArithmeticTestScores'];
        this.ObjectScores = this.malinIntelligenceReportData[0]['ObjectScores'];
        this.VocabularyTestScores = this.malinIntelligenceReportData[0]['VocabularyTestScores'];
        this.MazeTestScores = this.malinIntelligenceReportData[0]['MazeTestScores'];
        this.AnalogiesScores = this.malinIntelligenceReportData[0]['AnalogiesScores'];
        this.CodingScores = this.malinIntelligenceReportData[0]['CodingScores'];
        this.VQ = this.malinIntelligenceReportData[0]['VQ'];
        this.PQ = this.malinIntelligenceReportData[0]['PQ'];
        this.FullScaleIQ = this.malinIntelligenceReportData[0]['FullScaleIQ'];
        this.malinComment = this.malinIntelligenceReportData[0]['Comment'];
      }
      if (this.developmentProfileReportData.length > 0) {
       
        this.showDevelopment = true;

        this.PhysicalAgeEquivalent =
          this.developmentProfileReportData[0]['Physical Age Equivalent'];
        this.PhysicalCategory =
          this.developmentProfileReportData[0]['Physical Category'];
        this.PhysicalScore =
          this.developmentProfileReportData[0]['Physical Score'];
        this.SocialCategory =
          this.developmentProfileReportData[0]['Social Category'];
        this.SocialEquivalent =
          this.developmentProfileReportData[0]['Social Equivalent'];
        this.SocialScore = this.developmentProfileReportData[0]['Social Score'];
        this.GeneralAgeEquivalent =
          this.developmentProfileReportData[0]['General Age Equivalent'];
        this.GeneralDevCategory =
          this.developmentProfileReportData[0]['General Dev Category'];
        this.AdaptiveBehaviorAgeEquivalent =
          this.developmentProfileReportData[0][
            'Adaptive Behavior Age Equivalent'
          ];
        this.AdaptiveBehaviorCategory =
          this.developmentProfileReportData[0]['Adaptive Behavior Category'];
        this.AdaptiveBehaviorScore =
          this.developmentProfileReportData[0]['Adaptive Behavior Score'];
        this.CognitiveAgeEquivalent =
          this.developmentProfileReportData[0]['Cognitive Age Equivalent'];
        this.CognitiveCategory =
          this.developmentProfileReportData[0]['Cognitive Category'];
        this.CognitiveScore =
          this.developmentProfileReportData[0]['Cognitive Score'];
        this.CommAgeEquivalent =
          this.developmentProfileReportData[0]['Comm Age Equivalent'];
        this.CommCategory =
          this.developmentProfileReportData[0]['Comm Category'];
        this.CommStandardScore =
          this.developmentProfileReportData[0]['Comm Standard Score'];
         this.developmentalarrayData= this.developmentProfileReportData['0']
             }
             if (this.childchecklistReportData.length > 0) {
       
              this.showchildchecklist = true;
      
              this.AnxiousScores = this.childchecklistReportData[0]['AnxiousScores'];
              this.AnxiousTscore =
                this.childchecklistReportData[0]['AnxiousTscore'];
              this.AnxiousRange =
                this.childchecklistReportData[0]['AnxiousRange'];
              this.WithdrawnScores =
                this.childchecklistReportData[0]['WithdrawnScores'];
              this.WithdrawnTscore =
                this.childchecklistReportData[0]['WithdrawnTscore'];
              this.WithdrawnRange =
                this.childchecklistReportData[0]['WithdrawnRange'];
              this.SomaticComplaintScores =
                this.childchecklistReportData[0]['SomaticComplaintScores'];
              this.SomaticComplaintTscore =
                this.childchecklistReportData[0]['SomaticComplaintTscore'];
              this.SomaticComplaintRange =
                this.childchecklistReportData[0]['SomaticComplaintRange'];
              this.SocialProblemScores =
                this.childchecklistReportData[0]['SocialProblemScores'];
              this.SocialProblemRange =
                this.childchecklistReportData[0]['SocialProblemRange'];
              this.SocialProblemTscore =
                this.childchecklistReportData[0]['SocialProblemTscore'];
              this.ThoughtProblemScore =
                this.childchecklistReportData[0]['ThoughtProblemScore'];
              this.ThoughtProblemTscore =
                this.childchecklistReportData[0]['ThoughtProblemTscore'];
              this.ThoughtProblemRange =
                this.childchecklistReportData[0]['ThoughtProblemRange'];
              this.AttentionProblemScore =
                this.childchecklistReportData[0]['AttentionProblemScore'];
              this.AttentionProblemTscore =
                this.childchecklistReportData[0]['AttentionProblemTscore'];
              this.AttentionProblemRange =
                this.childchecklistReportData[0]['AttentionProblemRange'];
              this.RuleBreakingBehaviorScore =
                this.childchecklistReportData[0]['RuleBreakingBehaviorScore'];
              this.RuleBreakingBehaviorTscore = this.childchecklistReportData[0]['RuleBreakingBehaviorTscore'];
              this.RuleBreakingBehaviorRange =
                this.childchecklistReportData[0]['RuleBreakingBehaviorRange'];
              this.AggressiveBehaviorScores =
                this.childchecklistReportData[0]['AggressiveBehaviorScores'];
              this.AggressiveBehaviorTscore = this.childchecklistReportData[0]['AggressiveBehaviorTscore'];
              this.AggressiveBehaviorRange =
                this.childchecklistReportData[0]['AggressiveBehaviorRange'];
              this.Comments =
                this.childchecklistReportData[0]['Comment'];
            }
            if (this.ConnersParentRatingScaleReportData.length>0) {
              this.showConnersParentRatingScaleData=true
              this.ConnersParentRatingScaleData=this.ConnersParentRatingScaleReportData[0]
            }
            if (this.ravenStandardProgressiveReportData.length > 0) {
       
              this.showRavenStandard = true;
      
              this.ravenRawScore = this.ravenStandardProgressiveReportData[0]['Raw Score'];
              this.ravenPecentile = this.ravenStandardProgressiveReportData[0]['Percentile'];
              this.ravenGrade = this.ravenStandardProgressiveReportData[0]['Grade'];
              this.ravenDescription = this.ravenStandardProgressiveReportData[0]['Interpretation'];
              this.ravenCorrespondsTo =
                this.ravenStandardProgressiveReportData[0]['Corresponds To'];
            }
            if(this.viewStutteringAssessmentReportData.length>0){
              this.showStutteringAssessment = true;
              this.StutteringAssessmentData=this.viewStutteringAssessmentReportData[0]
            }
            if(this.viewPragmaticSkillsReportData.length>0){
              this.showPragmaticSkillsReport = true;
              this.PragmaticSkillsData=this.viewPragmaticSkillsReportData[0]
            }
      
      if (this.indianScaleReportData.length > 0) {
        
        this.showIndianScale = true;

        this.indianScaleSocialReciprocity =
          this.indianScaleReportData[0]['SOCIAL RECIPROCITY'];
        this.indianScaleSocialResponsiveness =
          this.indianScaleReportData[0]['EMOTIONAL RESPONSIVENESS'];
        this.indianScaleSpeechLanguageAndCommunication =
          this.indianScaleReportData[0]['SPEECH COMMUNICATION'];
        this.indianScaleBehaviourPatterns =
          this.indianScaleReportData[0]['BEHAVIOUR PATTERNS'];
        this.indianScaleSensoryAspects =
          this.indianScaleReportData[0]['SENSORY ASPECTS'];
        this.indianScaleCognitiveComponent =
          this.indianScaleReportData[0]['COGNITIVE COMPONENT'];
        this.indianScaleFinalComment =
          this.indianScaleReportData[0]['Final Comment'];
      }
     
      if (this.perceptualReportData.length > 0) {
       
        this.showPerceptual = true;

        this.Arithmetic = this.perceptualReportData[0]['Arithmetic'];
        this.ArithmeticComments =
          this.perceptualReportData[0]['ArithmeticComments'];
        this.VisualDiscr = this.perceptualReportData[0]['VisualDiscr'];
        this.VisualDiscrComments =
          this.perceptualReportData[0]['VisualDiscrComments'];
        this.VisualMemoryTest =
          this.perceptualReportData[0]['VisualMemoryTest'];
        this.VisualMemoryTestComments =
          this.perceptualReportData[0]['VisualMemoryTestComments'];
        this.AuditoryMemory = this.perceptualReportData[0]['AuditoryMemory'];
        this.AuditoryMemoryComments =
          this.perceptualReportData[0]['AuditoryMemoryComments'];
        this.Attention = this.perceptualReportData[0]['Attention'];
        this.AttentionComments =
          this.perceptualReportData[0]['AttentionComments'];
        this.DoubleNumCancel = this.perceptualReportData[0]['DoubleNumCancel'];
        this.DoubleNumCancelComments =
          this.perceptualReportData[0]['DoubleNumCancelComments'];
        this.Language = this.perceptualReportData[0]['Language'];
        this.LanguageComments =
          this.perceptualReportData[0]['LanguageComments'];
        this.Reading = this.perceptualReportData[0]['Reading'];
        this.ReadingComments = this.perceptualReportData[0]['ReadingComments'];
        this.Comprehension = this.perceptualReportData[0]['Comprehension'];
        this.ComprehensionComments =
          this.perceptualReportData[0]['ComprehensionComments'];
        this.Spelling = this.perceptualReportData[0]['Spelling'];
        this.SpellingComments =
          this.perceptualReportData[0]['SpellingComments'];
        this.WritingAndCopy = this.perceptualReportData[0]['WritingAndCopy'];
        this.WritingAndCopyComments =
          this.perceptualReportData[0]['WritingAndCopyComments'];
        this.WritingSkills = this.perceptualReportData[0]['WritingSkills'];
        this.WritingSkillsComments =
          this.perceptualReportData[0]['WritingSkillsComments'];
        this.ExpressiveWriting =
          this.perceptualReportData[0]['ExpressiveWriting'];
        this.ExpressiveWritingComments =
          this.perceptualReportData[0]['ExpressiveWritingComments'];
        this.Copying = this.perceptualReportData[0]['Copying'];
        this.CopyingComments = this.perceptualReportData[0]['CopyingComments'];
      }

      if (this.wechslerReportData.length >0) {
       
        this.showWechsler = true;

        this.SubsetScore = this.wechslerReportData[0]['SubsetScore'];
        this.ReadCompStandardScore =
          this.wechslerReportData[0]['ReadCompStandardScore'];
        this.ReadCompConfidenceInterval =
          this.wechslerReportData[0]['ReadCompConfidenceInterval'];
        this.ReadCompPercentileRank =
          this.wechslerReportData[0]['ReadCompPercentileRank'];
        this.ReadCompGradeEquivalent =
          this.wechslerReportData[0]['ReadCompGradeEquivalent'];
        this.WordReadStandardScore =
          this.wechslerReportData[0]['WordReadStandardScore'];
        this.WordReadConfidence =
          this.wechslerReportData[0]['WordReadConfidence'];
        this.WordReadPercentileRank =
          this.wechslerReportData[0]['WordReadPercentileRank'];
        this.WordReadGradeEquivalent =
          this.wechslerReportData[0]['WordReadGradeEquivalent'];
        this.EssayCompStandardScore =
          this.wechslerReportData[0]['EssayCompStandardScore'];
        this.EssayCompConfidence =
          this.wechslerReportData[0]['EssayCompConfidence'];
        this.EssayCompPercentileRank =
          this.wechslerReportData[0]['EssayCompPercentileRank'];
        this.EssayCompGradeEquivalent =
          this.wechslerReportData[0]['EssayCompGradeEquivalent'];
        this.NumOperStandardScore =
          this.wechslerReportData[0]['NumOperStandardScore'];
        this.NumOperConfidence =
          this.wechslerReportData[0]['NumOperConfidence'];
        this.NumOperPercentileRank =
          this.wechslerReportData[0]['NumOperPercentileRank'];
        this.NumOperGradeEquivalent =
          this.wechslerReportData[0]['NumOperGradeEquivalent'];
        this.SpelStandardScore =
          this.wechslerReportData[0]['SpelStandardScore'];
        this.SpelConfidence = this.wechslerReportData[0]['SpelConfidence'];
        this.SpelPercentileRank =
          this.wechslerReportData[0]['SpelPercentileRank'];
        this.SpelGradeEquivalent =
          this.wechslerReportData[0]['SpelGradeEquivalent'];
        this.Comment = this.wechslerReportData[0]['Comment'];
        this.MathematicsComment =
          this.wechslerReportData[0]['MathematicsComment'];
        this.WrittenExpComment =
          this.wechslerReportData[0]['WrittenExpComment'];
      }
      if (this.humanDrwaingTestReportData.length > 0) {
        this.humanDrwaingTestReport = true;
      }
      if (this.houseTreePersonTestReportData.length > 0) {
       
        this.houseTreePersonTestReport = true;
        this.houseTreePersonTestComment=this.houseTreePersonTestReportData[0].comment

      }
      if (this.childAnxietyReportData.length > 0) {     
        this.showchildAnxietyReport = true;
        this.PanicDisorderScore = this.childAnxietyReportData[0]['PanicDisorderScore'];
        this.GeneralizedAnxietyDisorderScore = this.childAnxietyReportData[0]['GeneralizedAnxietyDisorderScore'];
        this.SeparationAnxietyDisorderScore = this.childAnxietyReportData[0]['SeparationAnxietyDisorderScore'];
        this.SocialAnxietyDisorderScore = this.childAnxietyReportData[0]['SocialAnxietyDisorderScore'];
        this.SchoolAvoidanceScore = this.childAnxietyReportData[0]['SchoolAvoidanceScore'];
        this.AnxietyDisorderScore = this.childAnxietyReportData[0]['AnxietyDisorderScore'];
        this.anxietyComment = this.childAnxietyReportData[0]['Comment'];

      }
      if (this.dsmvReportData.length > 0) {
       
        this.dsmvReport = true;

        this.ACriteria = this.dsmvReportData[0]['ACriteria'];
        this.ACriteriaComment = this.dsmvReportData[0]['ACriteriaComment'];
        this.BCriteria = this.dsmvReportData[0]['BCriteria'];
        this.BCriteriaComment = this.dsmvReportData[0]['BCriteriaComment'];
        this.CCriteria = this.dsmvReportData[0]['CCriteria'];
        this.CCriteriaComment = this.dsmvReportData[0]['CCriteriaComment'];
        this.DCriteria = this.dsmvReportData[0]['DCriteria'];
        this.DCriteriaComment = this.dsmvReportData[0]['DCriteriaComment'];
        this.Question5 = this.dsmvReportData[0]['Question5'];
        this.Question5Comment = this.dsmvReportData[0]['Question5Comment'];
        this.Question6 = this.dsmvReportData[0]['Question6'];
        this.Question6Comment = this.dsmvReportData[0]['Question6Comment'];
        this.Question7 = this.dsmvReportData[0]['Question7'];
        this.Question7Comment = this.dsmvReportData[0]['Question7Comment'];

      }
      if (this.epidemiologicalReportData.length > 0) {
       
        this.epidemiologicalReport = true;

        this.NotAtAllScore = this.epidemiologicalReportData[0]['NotAtAllScore'];
        this.ALittleScore = this.epidemiologicalReportData[0]['ALittleScore'];
        this.SomeScore = this.epidemiologicalReportData[0]['SomeScore'];
        this.ALotScore = this.epidemiologicalReportData[0]['ALotScore'];
        this.TotalRawScore = this.epidemiologicalReportData[0]['TotalRawScore'];
        this.epidemiologicalComment = this.epidemiologicalReportData[0]['Comment'];

      }

      if (this.DSMVADHDCriteriaReportData.length>0) {
        this.showDSMVADHDCriteria=true
        this.DSMVADHDCriteriaData=this.DSMVADHDCriteriaReportData[0]
      }
      if (this.DSMVASDCriteriaReportData.length>0) {
        this.showDSMVASDCriteriaData=true
        this.DSMVASDCriteriaData=this.DSMVASDCriteriaReportData[0]
      }
      if (this.SocialResponsivenessScaleReportData.length>0) {
        this.showSocialResponsivenessScale=true
        this.SocialResponsivenessScaleData=this.SocialResponsivenessScaleReportData[0]
      }

      if (this.SessionNotesReportData.length > 0) {
       
        this.showSessionNotes = true;
      }








     
      
      
      if (this.getFollowUpDateData['Follow Date']==''|| this.getFollowUpDateData['Follow Date']==undefined || this.getFollowUpDateData['Follow Date']==null) {
        this.showFollowUpDateData = false;
      } else {
        this.showFollowUpDateData = true;
      }
     
      if (this.ProvisionalDiagnosisReportData.length > 0) {
       
        this.showProvisionalDiagnosis = true;
      }
      if(this.prescriptionDetails.length>0){
        debugger;
        this.patientInfo=this.prescriptionDetails[0]
        // this.prescription=response['result'][0].Prescription
        if(this.prescriptionDetails[0].Prescription.length>0){
         this.columnData = Object.keys(this.prescriptionDetails[0].Prescription[0]);
         this.rowData = this.prescriptionDetails[0].Prescription;
         this.showprescription=true
        }else{
         this.columnData=[]
        }
         
         try{
           this.prescriptionData=this.rowData[0].MP_Prescription
         }catch{
           this.prescriptionData=''
         }
         this.test = this.patientInfo['Branch']
      }
     
      if (this.VitalsExamReportData.length>0) {
        this.showVitalsExamData=true
        this.VitalsExamData=this.VitalsExamReportData[0]
      }
      if (this.GeneralExamReportData.length>0) {
        this.showGeneralExamData=true
        this.GeneralExamData=this.GeneralExamReportData[0]
      }
     
    
     
     
     
      
     
      
    
      
     
     
     
     
      
    

     
      
    });
  }
  print() {
    window.print();
  }

  publish(){
    let obj = {};
    obj['Aid'] = JSON.parse(localStorage.getItem('appointmentId'));
    this.historyservice.publishReport(obj).subscribe(x=>{
      if(x.hasOwnProperty('msg')){
        // alert(x['msg'])
        this.toast.success(
          {
            detail:"Success",summary:x['msg'],duration:ApiService.PopupTimeout
          }
          );
      }
      else if(x.hasOwnProperty('err')){
       // alert(x['err'])
        this.toast.error(
          {
            detail:"Error Message",summary:x['err'],duration:ApiService.PopupTimeout
          }
          );
      }
    });
  }

}
