import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-wechsler-individual-achievement-test',
  templateUrl: './wechsler-individual-achievement-test.component.html',
  styleUrls: ['./wechsler-individual-achievement-test.component.scss']
})
export class WechslerIndividualAchievementTestComponent implements OnInit {
public form:FormGroup
ID: string;
PID: string;
appointmentId;
visitId;
public columnData:any[]=[]
public rowData:any[]=[]
showData;
wechslerProfile=true
title: string;
  constructor(private fb:FormBuilder, private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService
    ) {
    this.form=this.fb.group({
      subsetScore:new FormControl(''),
      readingComprehensionStandardScore:new FormControl(''),
      readingComprehensionConfidenceInterval:new FormControl(''),
      readingComprehensionPercentileRank:new FormControl(''),
      readingComprehensionGradeEquivalent:new FormControl(''),
      wordReadingStandardScore:new FormControl(''),
      wordReadingConfidenceInterval:new FormControl(''),
      wordReadingPercentileRank:new FormControl(''),
      wordReadingGradeEquivalent:new FormControl(''),
      essayCompositionStandardScore:new FormControl(''),
      essayCompositionConfidenceInterval:new FormControl(''),
      essayCompositionPercentileRank:new FormControl(''),
      essayCompositionGradeEquivalent:new FormControl(''),
      numericalOperationsStandardScore:new FormControl(''),
      numericalOperationsConfidenceInterval:new FormControl(''),
      numericalOperationsPercentileRank:new FormControl(''),
      numericalOperationsGradeEquivalent:new FormControl(''),
      spellingStandardScore:new FormControl(''),
      spellingConfidenceInterval:new FormControl(''),
      spellingPercentileRank:new FormControl(''),
      spellingGradeEquivalent:new FormControl(''),
      comment:new FormControl(''),
      mathematicsComment:new FormControl(''),
      writtenExpressionComment:new FormControl(''),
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
      this.wechslerProfile=false
       this.viewData()
    }
    else{
      this.wechslerProfile=true
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewWechslerTestForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId == undefined ? '' : this.visitId;
      this.histservice
        .submitWechslerTestForm(data)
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
        .submitWechslerTestForm(data)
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
