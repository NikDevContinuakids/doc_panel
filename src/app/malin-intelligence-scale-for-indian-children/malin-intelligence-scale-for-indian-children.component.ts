import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-malin-intelligence-scale-for-indian-children',
  templateUrl: './malin-intelligence-scale-for-indian-children.component.html',
  styleUrls: ['./malin-intelligence-scale-for-indian-children.component.scss'],
})
export class MalinIntelligenceScaleForIndianChildrenComponent
  implements OnInit
{
  public forms: any[] = [];
  public form:FormGroup
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  malinIntelligence
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb:FormBuilder
  ) {
    this.form=this.fb.group({
      informationTestScores:new FormControl(''),
      pictureCompletionTestScores:new FormControl(''),
      generalComprehensionTestScores:new FormControl(''),
      blockDesignTestScores:new FormControl(''),
      arithmeticTestScores:new FormControl(''),
      objectAssemblyTestScores:new FormControl(''),
      vocabularyTestScores:new FormControl(''),
      mazeTestScores:new FormControl(''),
      analogiesAndSimilaritiesTestScores:new FormControl(''),
      codingScores:new FormControl(''),
      VQ:new FormControl(''),
      PQ:new FormControl(''),
      fullScaleIQ:new FormControl(''),
      comment:new FormControl('')
    })
  }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != '') {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Malin Intelligence Scale for Indian Children';
      //   this.submitButtonTitle = 'Update';
      // } else {
       
      // }
    });
    if(this.showData){
      this.malinIntelligence=false
      this.viewData()
      
    }else{
      this.malinIntelligence=true
      this.getFormFields();
        this.title = 'Add Malin Intelligence Scale for Indian Children';
        this.submitButtonTitle = 'Submit';
    }

  }

  viewData(){
    
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewMalinIntelligenceScaleforIndianChildrenForm(obj).subscribe((data)=>{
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
    this.histservice
      .getMalinIntelligenceScaleforIndianChildrenForm(obj)
      .subscribe((data) => {
        this.visitId = data['Id'];
        this.forms.push(data['result']);
      });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      // data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice
        .submitMalinIntelligenceScaleforIndianChildrenForm(data)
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
        .submitMalinIntelligenceScaleforIndianChildrenForm(data)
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
