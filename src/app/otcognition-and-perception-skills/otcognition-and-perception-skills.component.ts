
import { Component, OnInit } from '@angular/core'; 
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 
@Component({ 
  selector: 'app-otcognition-and-perception-skills',
  templateUrl: './otcognition-and-perception-skills.component.html',
  styleUrls: ['./otcognition-and-perception-skills.component.scss']
}) 
export class OTCognitionAndPerceptionSkillsComponent implements OnInit {  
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
        this.title = 'Edit OT Cognition And Perception Skills'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add OT Cognition And Perception Skills'; 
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
    this.histservice.getOTCognitionAndPerceptionSkillsForm().subscribe(data => {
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
      this.histservice.submitOTCognitionAndPerceptionForm(data).subscribe(response => {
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
      this.histservice.submitOTCognitionAndPerceptionForm(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }
}

