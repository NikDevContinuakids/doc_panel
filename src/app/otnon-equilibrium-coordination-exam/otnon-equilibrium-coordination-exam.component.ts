import { Component, OnInit } from '@angular/core'; 
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 
@Component({ 
  selector: 'app-otnon-equilibrium-coordination-exam',
  templateUrl: './otnon-equilibrium-coordination-exam.component.html',
  styleUrls: ['./otnon-equilibrium-coordination-exam.component.scss']
})  
export class OTNonEquilibriumCoordinationExamComponent implements OnInit {    
  public forms: any[] = [];  
  ID: string;  
  PID: string;  
  title: string;  
  submitButtonTitle: string;   
  constructor(   
    private histservice: historyService,  
    private route: ActivatedRoute,  
  ) { }  
         
  ngOnInit() { 
    this.route.queryParams.subscribe(params => { 
      this.ID = params['ID']; 
      this.PID = params['PID']; 
      if (this.ID != null && this.ID != undefined && this.ID != "") { 
        this.EditData(this.ID); 
        this.title = 'Edit OT Non Equilibrium Coordination'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add OT Non Equilibrium Coordination'; 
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
    this.histservice.getOTNonEquilibriumCoordinationForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));   
    });
  }
      
  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] = this.ID;
      this.histservice.submitOTNonEquilibriumCoordinationForm(data).subscribe(response => {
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
      this.histservice.submitOTNonEquilibriumCoordinationForm(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }
}

