import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';
declare var bootstrap:any
@Component({
  selector: 'app-patient-assessments',
  templateUrl: './patient-assessments.component.html',
  styleUrls: ['./patient-assessments.component.scss']
})
export class PatientAssessmentsComponent implements OnInit {
  @ViewChild('dynamicCompModal') dynamicCompModal!: ElementRef;

 
  // @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];
  title: string;
  ads: AdItem[] = [];
forms2:any[]=[];
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;

  constructor(
    private adService: AdService,
    private _patientAssessmentservice: PatientAssessmentsService,
    private route: ActivatedRoute,
    private apiservice:ApiService
    ) { }

  ngOnInit(): void {
    debugger;
    this.ads = this.adService.getAds();

    this.getFormFields();

  }
  openModal2(test) {
    
    let obj={}
    // this.headerName=obj['headerName']
    ApiService.historyCardData.next(test);

    this.AdBannerCom.loadComponent(this.headerName);
    const modal = new bootstrap.Modal(this.dynamicCompModal.nativeElement);
    modal.show();
  }
  // submitButtonTitle;
  headerName2;
  particularIdValue(test){
    debugger;
    // this.submitButtonTitle='Submit'
    // this.forms2=[]
    // this.headerName2=headername
    // this.forms2.push(test)
    this.openModal2(test)
  }

  getFormFields(){
    this._patientAssessmentservice.getAssessmentForm().subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
  headerName;
  openModal(obj){
    
    // this.addModelHeader.emit(headerName);
    ApiService.historyCardData.next(obj['id']);
    this.headerName=obj['headerName']

    this.AdBannerCom.loadComponent(this.headerName);
  }
}
