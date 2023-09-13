import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-screen-for-child-anxiety-related-disorders',
  templateUrl: './screen-for-child-anxiety-related-disorders.component.html',
  styleUrls: ['./screen-for-child-anxiety-related-disorders.component.scss']
})
export class ScreenForChildAnxietyRelatedDisordersComponent implements OnInit {
  PID;
  appointmentId;
  showData;
  showChildAnxiety;
  public columnData:any[]=[]
  public rowData:any[]=[]
public form:FormGroup
  constructor( private route:ActivatedRoute,   private histservice: historyService,private fb:FormBuilder,private toast:NgToastService) {
    this.form=this.fb.group({
      panicDisorderScore:new FormControl(''),
      generalizedAnxietyDisorderScore:new FormControl(''),
      separationAnxietyDisorderScore:new FormControl(''),
      socialAnxietyDisorderScore:new FormControl(''),
      schoolAvoidanceScore:new FormControl(''),
      anxietyDisorderScore:new FormControl(''),
     
      comment:new FormControl('')
    })
   }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe((params) => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    if(this.showData){
      this.showChildAnxiety=false
       this.viewData()
    }
    else{
      this.showChildAnxiety=true
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewChildAnxietyRelatedDisordersForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  SubmitData(data) {
    ;
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      this.histservice
        .submitChildAnxietyRelatedDisordersForm(data)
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
    } else {
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        data['PID'] = this.PID;
      } else {
        data['PID'] = '1';
      }
      this.histservice
        .submitChildAnxietyRelatedDisordersForm(data)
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

}
