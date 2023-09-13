import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-dsm-v-criteria-for-adhd',
  templateUrl: './dsm-v-criteria-for-adhd.component.html',
  styleUrls: ['./dsm-v-criteria-for-adhd.component.scss']
})
export class DSMVCriteriaForADHDComponent implements OnInit {
  public form:FormGroup;
  PID: string;
  ID;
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
        APersistent:new FormControl(''),
        BSeveral:new FormControl(''),
        CSeveral:new FormControl(''),
        DThere:new FormControl(''),
        Ethesymptoms:new FormControl(''),
        Combinedpresentation:new FormControl(''),
        Predominantly:new FormControl(''),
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
        this.editData()
        this.showDSMV=true
          
      }

    }
    editData(){
      let obj={}
      obj['AID']=this.appointmentId
      obj['PID']=this.PID
      this.histservice.DSMVADHDCriteriaReport(obj).subscribe(response=>{
        debugger;
        if(response['result'].length>0){
        let x=response['result'][0]
        this.ID=x['ID']
        this.form.patchValue({
          APersistent:x['APersistent'],
          BSeveral:x['BSeveral'],
          CSeveral:x['CSeveral'],
          DThere:x['DThere'],
          Ethesymptoms:x['Ethesymptoms'],
          Combinedpresentation:x['Combinedpresentation'],
          Predominantly:x['Predominantly'],

        })
      }
      })
    }
    viewData(){
      debugger;
      let obj={}
      obj['pid']=this.PID
      this.histservice.DSMVADHDCriteriaReport(obj).subscribe((data)=>{
        this.columnData=Object.keys(data['result'][0])
        this.columnData.splice(0,1)
        this.rowData=data['result']
      })
    }
    SubmitData(data) {
      
      if (this.ID != null && this.ID != undefined && this.ID != '') {
        data['PID'] = this.PID;
        data['Aid'] = this.appointmentId;
        data['Id'] = this.ID;
        this.histservice
          .submitDSMVADHDCriteria(data)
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
         data['Aid'] = this.appointmentId;
          data['PID'] = this.PID;
       
        
        this.histservice
          .submitDSMVADHDCriteria(data)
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
