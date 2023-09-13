import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-st-oroperipheral-exam',
  templateUrl: './st-oroperipheral-exam.component.html',
  styleUrls: ['./st-oroperipheral-exam.component.scss']
})
export class STOroperipheralExamComponent implements OnInit {
  public forms: any[] = [];
  
  PID: string;
  title: string;
  submitButtonTitle: string;
  page1=true;
  page2=false;
 
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
 
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.PID = JSON.parse(localStorage.getItem('patientPid'));
       
        if(this.showData){
          this.viewData()
         
          
        }else{
          this.getFormFields();
        
        this.submitButtonTitle = 'Submit';
        }
  }


  next(){
    this.page1=false
    this.page2=true
  }

 
  

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewSTOroperipheralExamForm(obj).subscribe((data)=>{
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
    this.histservice.getSTOroperipheralExamForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] =this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId;
      this.histservice.submitSTOroperipheralExamForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();
      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] =this.PID;
      }
      else {
        data["PID"] ="1";
      }
      this.histservice.submitSTOroperipheralExamForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();
      });
    }
  }

 

}
