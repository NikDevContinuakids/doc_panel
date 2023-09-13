import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-social-responsiveness-scale-two',
  templateUrl: './social-responsiveness-scale-two.component.html',
  styleUrls: ['./social-responsiveness-scale-two.component.scss']
})
export class SocialResponsivenessScaleTwoComponent implements OnInit {
  appointmentId;
  PID;
  showData;
  showSocial;
  ID;
  form:FormGroup
  public columnData:any[]=[]
  public rowData:any[]=[]
  @Output() openModals = new EventEmitter();

  constructor(private route:ActivatedRoute,private fb:FormBuilder, private histservice:historyService,private toast:NgToastService) {
    this.form=this.fb.group({
      socialAwarenessRawScore:new FormControl(''),
      socialAwarenessTscore:new FormControl(''),
      socialCognitionRawScore:new FormControl(''),
      socialCognitionTscore:new FormControl(''),
      socialCommunicationRawScore:new FormControl(''),
      socialCommunicationTscore:new FormControl(''),
      socialMotivationRawScore:new FormControl(''),
      socialMotivationTscore:new FormControl(''),
      SCIRawScore:new FormControl(''),
      SCITscore:new FormControl(''),
      restrictedAndRepetitiveBehaviorsRawScore:new FormControl(''),
      restrictedAndRepetitiveBehaviorsRawScoreTscore:new FormControl(''),
    })
   }
  socialAwarenessRawScore;
  ngOnInit(): void {
    debugger;
    this.socialAwarenessRawScore='test'
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    if(this.showData){
      this.showSocial=false
      this.viewData()
      
    }else{
      this.editData()
      this.showSocial=true
        
    }
  }

  editData(){
    let obj={}
    obj['AID']=this.appointmentId
    obj['PID']=this.PID
    this.histservice.SocialResponsivenessScaleReport(obj).subscribe(response=>{
      debugger;
      if(response['result'].length>0){
      let x=response['result'][0]
      this.ID=x['ID']
      this.form.patchValue({
        socialAwarenessRawScore:x['socialAwarenessRawScore'],
        socialAwarenessTscore:x['socialAwarenessTscore'],
        socialCognitionRawScore:x['socialCognitionRawScore'],
        socialCognitionTscore:x['socialCognitionTscore'],
        socialCommunicationRawScore:x['socialCommunicationRawScore'],
        socialCommunicationTscore:x['socialCommunicationTscore'],
        socialMotivationRawScore:x['socialMotivationRawScore'],
        socialMotivationTscore:x['socialMotivationTscore'],
        SCIRawScore:x['SCIRawScore'],
        SCITscore:x['SCITscore'],
        restrictedAndRepetitiveBehaviorsRawScore:x['BehaviorsRawScore'],
        restrictedAndRepetitiveBehaviorsRawScoreTscore:x['BehaviorsTscore'],

      })
    }
    })
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.SocialResponsivenessScaleReport(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }
  SubmitData(data){
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      data['Id'] = this.ID;
    }
    data['PID'] = this.PID;
    data['Aid'] = this.appointmentId;
    // data['Id'] = this.visitId==undefined?'':this.visitId;
    this.histservice
      .submitSocialResponsivenessScaleTwo(data)
      .subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        document.getElementById('closebuttonl').click();

      });
  }

}
