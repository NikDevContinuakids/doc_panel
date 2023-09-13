import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { PatientAssessmentsComponent } from '../patient-assessments/patient-assessments.component';

@Component({
  selector: 'app-ck-autism-screening',
  templateUrl: './ck-autism-screening.component.html',
  styleUrls: ['./ck-autism-screening.component.scss']
})
export class CkAutismScreeningComponent implements OnInit {
  public forms: any[] = [];
  public form:FormGroup
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  Score;
  showData;
  showAutism;
  columnData:any[]=[];
  rowData:any[]=[]
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private patientAssessment:PatientAssessmentsComponent,
    private toast: NgToastService,
    private fb:FormBuilder
  ) {
    this.form=this.fb.group({
      question1: new FormControl(''),
      question2: new FormControl(''),
      question3: new FormControl(''),
      question4: new FormControl(''),
      question5: new FormControl(''),
      question6: new FormControl(''),
      question7: new FormControl(''),
      question8: new FormControl(''),
      question9: new FormControl(''),
      question10: new FormControl(''),
      question11: new FormControl(''),
      question12: new FormControl(''),
      question13: new FormControl(''),
     
  
     
    });

  }

  ngOnInit(): void {
    debugger;
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    if(this.showData && this.showData!='1'){
      this.appointmentId=this.showData
    }
    this.route.queryParams.subscribe((params) => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != '') {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Childhood Autism Rating Scale';
      //   this.submitButtonTitle = 'Update';
      // } else {
       
      // }
    });
    if(this.showData=='1'){
      this.showAutism=false
       this.viewData()
      
    }else{
      this.showAutism=true
      this.editData();
        this.title = 'Add Childhood Autism Rating Scale';
        this.submitButtonTitle = 'Submit';
    }
  }
  viewParticular(id:any){
    debugger;
    document.getElementById('closebuttonl').click();
    this.patientAssessment.particularIdValue(id)
    // let obj = {};
    // obj['PID']=this.PID;
    // obj['Aid']=id;
    // this.patientAssessmentservice.getAddPHQAssessmentForm(obj).subscribe(response =>{
      // this.patientAssessment.particularIdValue(response['result'],"PHQ9")
    // })
    
  }
  viewData(){
    debugger;
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewCKASAssessmentForm(obj).subscribe((response)=>{
      if(response['result'].length>0){
        this.columnData=Object.keys(response['result'][0])
        this.columnData.splice(0,1)
        this.rowData=response['result']
        debugger;
        this.rowData.forEach(x=>{
          if(x.Score >=0 && x.Score < 3){
            x.Score="As per the parent reporting and responses to the screening questionnaire, the child is not at risk of autism spectrum disorder. Monitor your child’s development by tracking their developmental milestones. No screen time till 2 years, maximize interaction and play with your child."
          }else if(x.Score >= 3){
            x.Score="Child has some warning signs in development and may be at risk of autism spectrum disorder hence warrants a detailed assessment  by a trained professional (pediatric neurologist, developmental pediatrician or child psychologist)."
          }
        })
      }
      this.Score=response['result']['Score']
     
    })
  }

  editData(){
    let obj={}
    obj['PID']=this.PID
    obj['AID']=this.appointmentId
    this.ID=''
    this.histservice.editCKAutismScreening(obj).subscribe(response=>{
      debugger;
      if(response['result'].length>0){
        let x=response['result'][0]
        this.ID=x['ID']
        this.form.patchValue({
          question1:x['CKASConsistentEyeContact'],
          question2:x['CKASPointsTowardsObject'],
          question3:x['CKASFollowSimpleCommand'],
          question4:x['CKASRespondWhencalled'],
          question5:x['CKASTryToCopy'],
          question6:x['CKASCallOutMama'],
          question7:x['CKASInterestInplaying'],
          question8:x['CKASLimitedUseofLanguage'],
          question9:x['CKASFrequentEyeBlinkt'],
          question10:x['CKASClimbWithoutScare'],
          question11:x['CKASSpeakNonContextly'],
          question12:x['CKASIndicateTowardsObject'],
          question13:x['CKASAnyRegression']
          
        })
      }
    })
  }

  // SubmitData(data) {
  //   if (this.PID != null && this.PID != undefined && this.PID != '') {
  //     data['PID'] = this.PID;
  //     data['Aid'] = this.appointmentId;
  //     data['Id'] = this.visitId==undefined?'':this.visitId;
  //     this.histservice
  //       .submitChildhoodAutismRatingScaleForm(data)
  //       .subscribe((response) => {
  //         if (response.hasOwnProperty('msg')) {
  //           this.toast.success({
  //             detail: 'Success',
  //             summary: response['msg'],
  //             duration: ApiService.PopupTimeout,
  //           });
  //         } else if (response.hasOwnProperty('err')) {
  //           this.toast.error({
  //             detail: 'Error Message',
  //             summary: response['err'],
  //             duration: ApiService.PopupTimeout,
  //           });
  //         }
  //         document.getElementById('closebuttonl').click();

  //       });
  //   } else {
  //     if (this.PID != null && this.PID != undefined && this.PID != '') {
  //       data['PID'] = this.PID;
  //     } else {
  //       data['PID'] = '1';
  //     }
  //     this.histservice
  //       .submitChildhoodAutismRatingScaleForm(data)
  //       .subscribe((response) => {
  //         if (response.hasOwnProperty('msg')) {
  //           this.toast.success({
  //             detail: 'Success',
  //             summary: response['msg'],
  //             duration: ApiService.PopupTimeout,
  //           });
  //         } else if (response.hasOwnProperty('err')) {
  //           this.toast.error({
  //             detail: 'Error Message',
  //             summary: response['err'],
  //             duration: ApiService.PopupTimeout,
  //           });
  //         }
  //         document.getElementById('closebuttonl').click();

  //       });
  //   }
  // }
  score=0
  SubmitData(data){
    debugger;
    if(data.question1=='No'){
      this.score=this.score+1
    }
    if(data.question2=='No'){
      this.score=this.score+1
    }
    if(data.question3=='No'){
      this.score=this.score+1
    }
    if(data.question4=='No'){
      this.score=this.score+1
    }
    if(data.question5=='No'){
      this.score=this.score+1
    }
    if(data.question6=='No'){
      this.score=this.score+1
    }
    if(data.question7=='No'){
      this.score=this.score+1
    }
    if(data.question8=='Yes'){
      this.score=this.score+1
    }
    if(data.question9=='Yes'){
      this.score=this.score+1
    }
    if(data.question10=='Yes'){
      this.score=this.score+1
    }
    if(data.question11=='Yes'){
      this.score=this.score+1
    }
    if(data.question12=='Yes'){
      this.score=this.score+1
    }
    if(data.question13=='Yes'){
      this.score=this.score+1
    }
    data['score']=this.score
    data['pid'] = this.PID
    data['Aid'] = this.appointmentId
    if(this.ID){
      data['Id']=this.ID
    }
    this.histservice.submitCKASAssessmentForm(data).subscribe(x=>{
      if(x.hasOwnProperty('msg')){
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
        document.getElementById('closebuttonl').click();

      }else{
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }

    });
  }
}
