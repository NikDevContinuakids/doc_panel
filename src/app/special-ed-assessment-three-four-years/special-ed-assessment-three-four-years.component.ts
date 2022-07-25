import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 

@Component({
  selector: 'app-special-ed-assessment-three-four-years',
  templateUrl: './special-ed-assessment-three-four-years.component.html',
  styleUrls: ['./special-ed-assessment-three-four-years.component.scss']
})
export class SpecialEdAssessmentThreeFourYearsComponent implements OnInit {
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
        this.title = 'Edit Special Ed assessment: 3-4 years'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add Special Ed assessment: 3-4 years'; 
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
    this.histservice.getSpecialEdassessmentthreefouryearsForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }


}
