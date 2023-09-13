import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-patient-examination',
  templateUrl: './patient-examination.component.html',
  styleUrls: ['./patient-examination.component.scss']
})

export class PatientExaminationComponent  implements OnInit {
  // @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];
  public forms2: any[] = [];
  public forms3: any[] = [];
  public forms4: any[] = [];
  public forms5: any[] = [];
  public forms6: any[] = [];
  public forms7: any[] = [];
  ads: AdItem[] = [];
  isRouting: any[]=[];
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;

  showcards = true;
  speechCard=false;
  otCard=false;
  ptCard=false;
  languageCard=false;
  specialEducationCard=false;
  psychologyCard=false;
  headerName2 = '';

  constructor(
    private adService: AdService,
    private histservice: historyService,
    private router:Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {

        this.getFormFields();
        this.getSpeechTherapy();
        this.getOT();
        this.getPT();
        this.getLanguageAssessment();
        this.getSpecialeducationPage();
        this.assessmentAndPsychology();
        this.ads = this.adService.getAds();

  }

  getFormFields() {
    this.histservice.getExaminationPage().subscribe(data => {
      this.forms.push(data['result']);
    });
  }


  getSpeechTherapy(){
    this.histservice.getSpeechTherapyPage().subscribe(data => {
      this.forms2.push(data['result']);
    });
  }
  getOT(){
    this.histservice.getOTTherapyPage().subscribe(data => {
      this.forms3.push(data['result']);
    });
  }
  getPT(){
    this.histservice.getPTTherapyPage().subscribe(data => {
      this.forms4.push(data['result']);
    });
  }
  getLanguageAssessment(){
    this.histservice.getLanguagePage().subscribe(data => {
      this.forms5.push(data['result']);
    });
  }
  getSpecialeducationPage(){
    this.histservice.getSpecialedPage().subscribe(data => {
      this.forms6.push(data['result']);
    });
  }
  assessmentAndPsychology(){
    this.histservice.getAssessmentPhycologyPage().subscribe(data => {
      this.forms7.push(data['result']);
    });
  }
  back(){
    this.showcards = true;
    this.speechCard=false;
    this.otCard=false;
    this.ptCard=false;
    this.languageCard=false;
    this.specialEducationCard=false;
    this.psychologyCard=false;
  }
  headerName;
  openModal(obj){
    // this.addModelHeader.emit(headerName);
    this.headerName=obj['headerName']
    this.headerName2 = this.headerName;
    if(this.headerName2=='ST - Oroperipheral Exam'||this.headerName2=='ST - Articulation - Speech Intelligibility'||this.headerName2=='ST - Articulation - Voice'
    ||this.headerName2=='ST - Verbal Communication'||this.headerName2=='ST - Non-verbal Communication'||this.headerName2=='OT - Hand Functions'||this.headerName2=='OT - Non-Equilibrium Co-Ordination Exam'||this.headerName2=='OT - Equilibrium Co-Ordination Exam'
    ||this.headerName2=='OT - Cognition And Perception Skills'||this.headerName2=='OT - Sensory Exam'||this.headerName2=='OT - Sensory Profile'||this.headerName2=='OT - Additional Info'||this.headerName2=='PT - Functional Abilities'
    ||this.headerName2=='PT - Functional Limitations'||this.headerName2=='PT - Postural System Alignment'||this.headerName2=='PT - Postural System Alignment'||this.headerName2=='PT - Postural System BOS'||this.headerName2=='PT - Postural System COM'
    ||this.headerName2=='PT - Anticipatory Control'||this.headerName2=='PT - Postural Counterbalance'||this.headerName2=='PT - Postural Impairments'||this.headerName2=='PT - Movement System'||this.headerName2=='PT - Movement Strategies'
    ||this.headerName2=='PT - Range & Speed of Movement'||this.headerName2=='PT - Stability & Mobility'||this.headerName2=='PT - Movement System Impairment'||this.headerName2=='PT - Regulatory System'||this.headerName2=='PT - Neurometer System'
    ||this.headerName2=='PT - Musculoskeletal System'||this.headerName2=='PT - Sensory System'||this.headerName2=='PT - Cognitive System'||this.headerName2=='Receptive Language Assessment'||this.headerName2=='Expressive Language Assessment'
   ){
      this.headerName2=''
    }else{
      this.headerName2=this.headerName
    }
    ApiService.historyCardData.next(obj['id']);
    this.AdBannerCom.loadComponent(this.headerName);
  }

  // openModal2(headerName){
  //   this.addModelHeader.emit(headerName);
  // }


  navigatePageSpeech(){
    this.showcards = false;
    this.speechCard=true
  }
  navigatePageOt(){
    this.showcards = false;
    this.otCard=true
  }
  navigatePagePt(){
    this.showcards = false;
    this.ptCard=true
  }
  navigatePageLanguage(){
    this.showcards = false;
    this.languageCard=true
  }
  navigatePageEducation(){
    this.showcards = false;
    this.specialEducationCard=true
  }
  navigatePagePsychology(){
    this.showcards = false;
    this.psychologyCard=true
  }
  nextPage(){
    
  }

}

