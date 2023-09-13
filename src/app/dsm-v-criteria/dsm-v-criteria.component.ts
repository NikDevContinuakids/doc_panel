import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-dsm-v-criteria',
  templateUrl: './dsm-v-criteria.component.html',
  styleUrls: ['./dsm-v-criteria.component.scss']
})
export class DSMVCriteriaComponent implements OnInit {
public form:FormGroup;
PID: string;
appointmentId;
showData;
showDSMV;
public columnData:any[]=[]
  public rowData:any[]=[]
  constructor( private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb:FormBuilder) { 
    this.form=this.fb.group({
      ACriteria:new FormControl(''),
      ACriteriaComment:new FormControl(''),
      BCriteria:new FormControl(''),
      BCriteriaComment:new FormControl(''),
      CCriteria:new FormControl(''),
      CCriteriaComment:new FormControl(''),
      DCriteria:new FormControl(''),
      DCriteriaComment:new FormControl(''),
      question5:new FormControl(''),
      question5Comment:new FormControl(''),
      question6:new FormControl(''),
      question6Comment:new FormControl(''),
      question7:new FormControl(''),
      question7Comment:new FormControl(''),
    })
  }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    if(this.showData){
      this.showDSMV=false
      this.viewData()
      
    }else{
      this.showDSMV=true
        
    }
  }
  viewData(){
    
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewDSMVCriteriaForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }
  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      // data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice
        .submitDSMVCriteriaForm(data)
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
        .submitDSMVCriteriaForm(data)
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
