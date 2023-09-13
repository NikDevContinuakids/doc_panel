
import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';


@Component({
  selector: 'app-othand-functions',
  templateUrl: './othand-functions.component.html',
  styleUrls: ['./othand-functions.component.scss']
})
export class OTHandFunctionsComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  page1=true;
  page2=false;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast:NgToastService,
  ) { }

  ngOnInit() {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
        this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
        this.PID = JSON.parse(localStorage.getItem('patientPid'));
       
        // this.getFormFields2();
        // this.getFormFields3();
        // this.getFormFields4();
        // this.getFormFields5();
        // this.getFormFields6();
        // this.getFormFields7();
        // this.getFormFields8();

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
    this.histservice.viewOTHandFunctionsForm(obj).subscribe((data)=>{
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
    this.histservice.getOTHandFunctionsForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId == undefined ? '':this.visitId;
      this.histservice.submitOTHandFunctionsForm(data).subscribe(response => {
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();


        // if(response.err){
        //   document.getElementById("popup").innerHTML = `
        // <div class="alert alert-danger alert-dismissible fade show" role="alert">
        //  <strong>Error</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
        // }else
        // document.getElementById("popup").innerHTML = `
        // <div class="alert alert-success alert-dismissible fade show" role="alert">
        //  <strong>Success</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
      });
    }else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitOTHandFunctionsForm(data).subscribe(response => {
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();
      });

    }
  }

}

