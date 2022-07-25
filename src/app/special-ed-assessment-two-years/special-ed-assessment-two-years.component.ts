import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 

@Component({
  selector: 'app-special-ed-assessment-two-years',
  templateUrl: './special-ed-assessment-two-years.component.html',
  styleUrls: ['./special-ed-assessment-two-years.component.scss']
})
export class SpecialEdAssessmentTwoYearsComponent implements OnInit {
  public forms: any[] = [];  
  ID: string;  
  PID: string;  
  title: string;  
  submitButtonTitle: string;   

  constructor(
    private histservice: historyService,  
    private route: ActivatedRoute  
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => { 
      this.ID = params['ID']; 
      this.PID = params['PID']; 
      if (this.ID != null && this.ID != undefined && this.ID != "") { 
        this.EditData(this.ID); 
        this.title = 'Edit Special Ed assessment two years'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add Special Ed assessment two years'; 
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
    this.histservice.getSpecialEdassessmenttwoyearsForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }

}
