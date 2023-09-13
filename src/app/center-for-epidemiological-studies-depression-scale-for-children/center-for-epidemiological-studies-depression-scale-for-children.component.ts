import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-center-for-epidemiological-studies-depression-scale-for-children',
  templateUrl: './center-for-epidemiological-studies-depression-scale-for-children.component.html',
  styleUrls: ['./center-for-epidemiological-studies-depression-scale-for-children.component.scss']
})
export class CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent implements OnInit {
public form:FormGroup;
PID: string;
appointmentId;
showData;
showEpemiological;
public columnData:any[]=[]
  public rowData:any[]=[]
  constructor( private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb:FormBuilder) {
    this.form=this.fb.group({
      notAtAllScore:new FormControl(''),
      aLittleScore:new FormControl(''),
      someScore:new FormControl(''),
      aLotScore:new FormControl(''),
      totalRawScore:new FormControl(''),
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
    });
    if(this.showData){
      this.showEpemiological=false
      this.viewData()
      
    }else{
      this.showEpemiological=true
        
    }
  }
  viewData(){
    
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewEpidemiologicalStudiesDepressionScaleForm(obj).subscribe((data)=>{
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
        .submitEpidemiologicalStudiesDepressionScaleForm(data)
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
        .submitEpidemiologicalStudiesDepressionScaleForm(data)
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
