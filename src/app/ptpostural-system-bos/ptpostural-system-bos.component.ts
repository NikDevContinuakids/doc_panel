import { Component, OnInit } from '@angular/core'; 
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 
@Component({ 
  selector: 'app-ptpostural-system-bos',
  templateUrl: './ptpostural-system-bos.component.html',
  styleUrls: ['./ptpostural-system-bos.component.scss']
}) 
export class PTPosturalSystemBOSComponent implements OnInit {  
  public forms: any[] = [];  
  ID: string;   
  PID: string;   
  title: string;  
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
        this.title = 'Edit PT Postural System BOS'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add PT Postural System BOS';  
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
    this.histservice.getPTPosturalSystemBOSForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }

  // SubmitData(data) {
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["ID"] = this.ID;
  //     this.histservice.submitVisitReasonForm(data).subscribe(response => {
  //       alert(response.msg);
  //     });
  //   }
  //   else {
  //     if (this.PID != null && this.PID != undefined && this.PID != "") {
  //       data["PID"] = this.PID;
  //     }
  //     else {
  //       data["PID"] = "1";
  //     }
  //     this.histservice.submitVisitReasonForm(data).subscribe(response => {
  //       alert(response.msg);
  //     });

  //   }
  // }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.histservice.submitPTPosturalSystemBOSForm(data).subscribe(response => {
        alert(response.msg);
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitPTPosturalSystemBOSForm(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }
}

