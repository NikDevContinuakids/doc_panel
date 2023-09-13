import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-dsm-v-criteria-for-asd',
  templateUrl: './dsm-v-criteria-for-asd.component.html',
  styleUrls: ['./dsm-v-criteria-for-asd.component.scss']
})
export class DSMVCriteriaForASDComponent implements OnInit {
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
        persistentDeficit:new FormControl(''),
        persistentDeficitComment:new FormControl(''),
        restrictedRepetitive:new FormControl(''),
        restrictedRepetitiveComment:new FormControl(''),
        symptomsMust:new FormControl(''),
        symptomsMustComment:new FormControl(''),
        symptomsCause:new FormControl(''),
        symptomsCauseComment:new FormControl(''),
        theseDisturbances:new FormControl(''),
        theseDisturbancesComment:new FormControl(''),
        // question6:new FormControl(''),
        // question6Comment:new FormControl(''),
        // question7:new FormControl(''),
        // question7Comment:new FormControl(''),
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
           this.EditData();
      }
    }
    visitId;
    forms;
    // EditData(){
      
    //   let obj={}
    //   obj['pid']=this.PID
    //   this.histservice.viewDSMVCriteriaForm(obj).subscribe((data)=>{
       
    //     this.forms=data['result']
    //     this.visitId = data['Id'];
    //     this.editData()
    //   })
    // }
    EditData(){
       let obj={}
      obj['AID']=this.appointmentId
      this.histservice.editDSMVASDCriteria(obj).subscribe(response=>{
       let x=response['result'][0];
       this.form.patchValue({
        persistentDeficit:x.persistentDeficit,
        persistentDeficitComment:x.persistentDeficitComment,
        restrictedRepetitive:x.restrictedRepetitive,
        restrictedRepetitiveComment:x.restrictedRepetitiveComment,
        symptomsMust:x.symptomsMust,
        symptomsMustComment:x.symptomsMustComment,
        symptomsCause:x.symptomsCause,
        symptomsCauseComment:x.symptomsCauseComment,
        theseDisturbances:x.theseDisturbances,
        theseDisturbancesComment:x.theseDisturbancesComment,
       })
      })
    }
    viewData(){
      let obj={}
      obj['PID']=this.PID
      this.histservice.viewDSMVASDCriteria(obj).subscribe((data)=>{
        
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
          .submitDSMVASDCriteria(data)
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
