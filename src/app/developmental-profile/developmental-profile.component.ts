import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-developmental-profile',
  templateUrl: './developmental-profile.component.html',
  styleUrls: ['./developmental-profile.component.scss']
})
export class DevelopmentalProfileComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  developmentalProfile=true
public form:FormGroup
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb:FormBuilder
  ) {
    this.form=this.fb.group({
      physicalStandardScore:new FormControl(''),
      physicalDescriptiveCategory:new FormControl(''),
      physicalAgeEquivalent:new FormControl(''),
      adaptiveBehaviorStandardScore:new FormControl(''),
      adaptiveBehaviorDescriptiveCategory:new FormControl(''),
      adaptiveBehaviorAgeEquivalent:new FormControl(''),
      socialEmotionalStandardScore:new FormControl(''),
      socialEmotionalDescriptiveCategory:new FormControl(''),
      socialEmotionalAgeEquivalent:new FormControl(''),
      cognitiveStandardScore:new FormControl(''),
      cognitiveDescriptiveCategory:new FormControl(''),
      cognitiveAgeEquivalent:new FormControl(''),
      communicationStandardScore:new FormControl(''),
      communicationDescriptiveCategory:new FormControl(''),
      communicationAgeEquivalent:new FormControl(''),
      generalDevelopmentScoreStandardScore:new FormControl(''),
      generalDevelopmentScoreDescriptiveCategory:new FormControl(''),
      generalDevelopmentScoreAgeEquivalent:new FormControl(''),
    })
   }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // this.PID = params['PID'];
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Developmental Profile';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {

      // }
    });
    if(this.showData){
      this.developmentalProfile=false
       this.viewData()

    }else{
      this.getFormFields();
      this.developmentalProfile=true
      this.title = 'Add Developmental Profile';
      this.submitButtonTitle = 'Submit';
    }

  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewDevelopmentalProfileForm(obj).subscribe((data)=>{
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
    this.histservice.getDevelopmentalProfileForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    ;
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitDevelopmentalProfileForm(data).subscribe(response => {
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
      this.histservice.submitDevelopmentalProfileForm(data).subscribe(response => {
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
