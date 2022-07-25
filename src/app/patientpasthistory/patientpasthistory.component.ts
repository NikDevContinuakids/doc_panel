import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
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
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Patient Past History';
        this.submitButtonTitle = 'Update';
      } 
      else {
        this.getFormFields();
        this.title = 'Add Patient Past History';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => { 
    //   this.forms.push(response['result']);  
    // });
  }

  getFormFields() {
    this.histservice.getPastHistoryForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }

  onFileChange(event: any) {  
    debugger;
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
    if (this.ID != null && this.ID != undefined && this.ID != "") {    
      this.formData.append('ID',this.ID);     
      this.formData.append('pastinvestigations',data.pastinvestigations);    
      this.formData.append('pasttreatments',data.pasttreatments);  
      this.formData.append('pastmedications',data.pastmedications);  
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);  
      }
      this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {  
        alert(response.msg);          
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
        alert(response.msg);       
      });  
    }
  }

}   