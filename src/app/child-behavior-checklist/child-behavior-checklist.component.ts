import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-child-behavior-checklist',
  templateUrl: './child-behavior-checklist.component.html',
  styleUrls: ['./child-behavior-checklist.component.scss']
})
export class ChildBehaviorChecklistComponent implements OnInit {
  public forms: any[] = [];
  childBehaviorChecklist;
  public form:FormGroup
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
 public rowData:any[]=[]
 showData;
  constructor(
    private histservice: historyService,
    private toast: NgToastService,
    private route: ActivatedRoute,
    private fb:FormBuilder
  ) {
    this.form=this.fb.group({
      anxiousScores:new FormControl(''),
      anxiousTscore:new FormControl(''),
      anxiousRange:new FormControl(''),
      withdrawnScores:new FormControl(''),
      withdrawnTscore:new FormControl(''),
      withdrawnRange:new FormControl(''),
      somaticComplaintScores:new FormControl(''),
      somaticComplaintTscore:new FormControl(''),
      somaticComplaintRange:new FormControl(''),
      socialProblemScores:new FormControl(''),
      socialProblemTscore:new FormControl(''),
      socialProblemRange:new FormControl(''),
      thoughtProblemScore:new FormControl(''),
      thoughtProblemTscore:new FormControl(''),
      thoughtProblemRange:new FormControl(''),
      attentionProblemScore:new FormControl(''),
      attentionProblemTscore:new FormControl(''),
      attentionProblemRange:new FormControl(''),
      ruleBreakingBehaviorScore:new FormControl(''),
      ruleBreakingBehaviorTscore:new FormControl(''),
      ruleBreakingBehaviorRange:new FormControl(''),
      aggressiveBehaviorScores:new FormControl(''),
      aggressiveBehaviorTscore:new FormControl(''),
      aggressiveBehaviorRange:new FormControl(''),
      comment:new FormControl(''),
    })
  }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Child Behavior Checklist';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {

      // }
    });
    if(this.showData){
       this.viewData()
       this.childBehaviorChecklist=false

    }else{
      this.getFormFields();
      this.childBehaviorChecklist=true

        this.title = 'Add Child Behavior Checklist';
        this.submitButtonTitle = 'Submit';
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewChildBehaviorChecklistForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  visitId;
  getFormFields() {
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.appointmentId;
    this.histservice.getChildBehaviorChecklistForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitChildBehaviorChecklistForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();

      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitChildBehaviorChecklistForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();

      });

    }
  }
}

