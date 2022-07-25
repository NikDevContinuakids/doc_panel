
import { Component, OnInit } from '@angular/core'; 
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 
@Component({ 
  selector: 'app-otequilibrium-co-ordination-exam',
  templateUrl: './otequilibrium-co-ordination-exam.component.html',
  styleUrls: ['./otequilibrium-co-ordination-exam.component.scss']
}) 

export class OTEquilibriumCoOrdinationExamComponent implements OnInit {  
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
        this.title = 'Edit OT Equilibrium Co-Ordination'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add OT Equilibrium Co-Ordination'; 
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
    this.histservice.getOTEquilibriumCoOrdinationForm().subscribe(data => {  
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
      this.histservice.submitOTEquilibriumCoordinationForm(data).subscribe(response => {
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
      this.histservice.submitOTEquilibriumCoordinationForm(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }
}

