import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-language-exposure-form',
  templateUrl: './language-exposure-form.component.html',
  styleUrls: ['./language-exposure-form.component.scss']
})
export class LanguageExposureFormComponent implements OnInit {
  form:FormGroup;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showLanguage;
  constructor(private fb:FormBuilder,private histservice:historyService, private toast:NgToastService, private historyservice:historyService) { 
    this.form=this.fb.group({
      languageSpoken:new FormControl(''),
      familyModel:new FormControl(''),
      modeOfCommunication:new FormControl('')
    })
  }
  PID;
  AID;
  showData;
  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.PID=localStorage.getItem('patientPid')
    this.AID=localStorage.getItem('appointmentId')
    if(this.showData){
      this.showLanguage=false
            this.viewData()    
          }else{
            this.editData()
            this.showLanguage=true
          }
  }
  viewData(){
    let obj={}
    obj['PID']=this.PID
    this.histservice.getlanguageExposure(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }
  ID;
  editData(){
    let obj={}
    obj['AID']=this.AID
    this.histservice.languageExposureReport(obj).subscribe((response)=>{
      let result=response['result']
      if(result.length>0){
        this.ID=response['result'][0].ID
     this.form.patchValue({
      languageSpoken:result[0]['SpokenAtHome'],
      familyModel:result[0]['FamilyModel'],
      modeOfCommunication:result[0]['CommunicationMode']
     })
    }
    })
  }
  submit(data){
    data['PID']=this.PID
    data['AID']=this.AID
    if(this.ID){
      data['Id']=this.ID
    }
    this.historyservice.submitlanguageExposureForm(data).subscribe(response=>{
       if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
            } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    })
  }

}
