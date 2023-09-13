import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-house-tree-person-test',
  templateUrl: './house-tree-person-test.component.html',
  styleUrls: ['./house-tree-person-test.component.scss']
})
export class HouseTreePersonTestComponent implements OnInit {
public form:FormGroup;
htpArray;
PID: string;
appointmentId;
public columnData:any[]=[]
public rowData:any[]=[]
showData;
showHouseTree;
  constructor(  private fb: FormBuilder,
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService) {
    this.form = this.fb.group({
      hfdtData: this.fb.array([this.showItem()]),
    comment:new FormControl('')
    });
   }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe((params) => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    this.htpArray=this.form.get('hfdtData') as FormArray
    if(this.showData){
      this.showHouseTree=false
       this.viewData()
    }
    else{
      this.showHouseTree=true
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewHumanTreePersonTestForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }
  private showItem(): FormGroup {
    return new FormGroup({
      'findings': new FormControl(''),
      'indicators': new FormControl('')
    })
  }
  addForm() {
    
    this.htpArray.push(this.showItem());
  }
  removeForm(i: number) {
    const x = this.htpArray;
  
    if (x.length > 1) {
      this.htpArray.removeAt(i);
  
    }
    // this.medicineDetails().removeAt(i);
  }

  SubmitData(data) {
    ;
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      this.histservice
        .submitHumanTreePersonTestForm(data)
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
        .submitHumanTreePersonTestForm(data)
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
