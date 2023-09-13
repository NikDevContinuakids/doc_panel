import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-human-form-drawing-test',
  templateUrl: './human-form-drawing-test.component.html',
  styleUrls: ['./human-form-drawing-test.component.scss']
})
export class HumanFormDrawingTestComponent implements OnInit {
  public form:FormGroup;
  htpArray;
  appointmentId;
  PID: string;
  showData;
  showHumanForm;
  public columnData:any[]=[]
public rowData:any[]=[]
  constructor(private route:ActivatedRoute, private fb:FormBuilder,private histservice:historyService, private toast:NgToastService) {
    this.form = this.fb.group({
      htpData: this.fb.array([this.showItem()]),
      });
   }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    this.htpArray=this.form.get('htpData') as FormArray
    if(this.showData){
      this.showHumanForm=false
       this.viewData()
    }
    else{
      this.showHumanForm=true
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewHumanFormDrawingtestForm(obj).subscribe((data)=>{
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
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      this.histservice
        .submitHumanFormDrawingtestForm(data)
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
        .submitHumanFormDrawingtestForm(data)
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
