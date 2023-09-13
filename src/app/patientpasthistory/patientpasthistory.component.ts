import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-patientpasthistory',
  templateUrl: './patientpasthistory.component.html',
  styleUrls: ['./patientpasthistory.component.scss']
})
export class PatientpasthistoryComponent implements OnInit {
  public forms: any[] = [];
  myFiles: any[] = [];
  PID: string;
  ID: string;
  title: string;
  formData: any;
  page1=false;
  page2=true;
  page3=false;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
 public rowData:any[]=[]
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }
  showData;
  ngOnInit() {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
    //  this.ID = params['ID'];
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData();
      //   this.title = 'Edit Patient Past History';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
       
     // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
       this.title = 'Add Patient Past History';
        this.submitButtonTitle = 'Submit';
      this.getFormFields();
    }
  }
  next(){
    this.page2=false;
    this.page3=true;
  }
  previous(){
    this.page2=false;
    this.page1=true;
  }
  viewData(){
    

    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPastHistoryForm(obj).subscribe((data)=>{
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
    this.histservice.getPastHistoryForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {
    let fileFormate = '';
    let fileformat = ['csv','xls', 'xlsx','pdf','jpg','jpeg','gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    this.formData = new FormData();
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      this.formData.append('PID',this.PID);
      this.formData.append('Aid',this.appointmentId);
      this.formData.append('pastinvestigations',data.pastinvestigations);
      this.formData.append('pasttreatments',data.pasttreatments);
      this.formData.append('pastmedications',data.pastmedications);
      this.formData.append('Id',this.visitId ==undefined ? '': this.visitId);
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
      }
      this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();

      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        this.formData.append('PID',this.PID);
      }
      else {
        this.formData.append('PID',"1");
      }

      this.formData.append('pastinvestigations',data.pastinvestigations);
      this.formData.append('pasttreatments',data.pasttreatments);
      this.formData.append('pastmedications',data.pastmedications);
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
      }
      this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {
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
