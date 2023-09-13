
import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
@Component({
  selector: 'app-ptfunctional-abilities',
  templateUrl: './ptfunctional-abilities.component.html',
  styleUrls: ['./ptfunctional-abilities.component.scss']
})
export class PTFunctionalAbilitiesComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  page1=true;
  page2=false;
  // page3=false;
  // page4=false;
  // page5=false;
  // page6=false;
  // page7=false;
  // page8=false;
  // page9=false;
  // page10=false;
  // page11=false;
  // page12=false;
  // page13=false;
  // page14=false;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
      this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit PT Functional Abilities';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
       
     // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add PT Functional Abilities';
      this.submitButtonTitle = 'Submit';
  }
  }
  next2(){
    this.page1=false
    this.page2=true
  }
  // next3(){
  //   this.page2=false
  //   this.page3=true
  // }
  // next4(){
  //   this.page3=false
  //   this.page4=true
  // }
  // next5(){
  //   this.page4=false
  //   this.page5=true
  // }
  // next6(){
  //   this.page5=false
  //   this.page6=true
  // }
  // next7(){
  //   this.page6=false
  //   this.page7=true
  // }
  // next8(){
  //   this.page7=false
  //   this.page8=true
  // }
  // next9(){
  //   this.page8=false
  //   this.page9=true
  // }
  // next10(){
  //   this.page9=false
  //   this.page10=true
  // }
  // next11(){
  //   this.page10=false
  //   this.page11=true
  // }
  // next12(){
  //   this.page11=false
  //   this.page12=true
  // }
  // next13(){
  //   this.page12=false
  //   this.page13=true
  // }
  // next14(){
  //   this.page13=false
  //   this.page14=true
  // }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPTFunctionalAbilitiesForm(obj).subscribe((data)=>{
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
    this.histservice.getPTFunctionalAbilitiesform(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitPTFunctionalAbilitiesForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitPTFunctionalAbilitiesForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });

    }
  }
}

