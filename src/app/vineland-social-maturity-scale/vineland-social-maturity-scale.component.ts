import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service'; 
import { ActivatedRoute } from '@angular/router'; 

@Component({
  selector: 'app-vineland-social-maturity-scale',
  templateUrl: './vineland-social-maturity-scale.component.html',
  styleUrls: ['./vineland-social-maturity-scale.component.scss']
})
export class VinelandSocialMaturityScaleComponent implements OnInit {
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
        this.title = 'Edit Vineland Social Maturity Scale'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add Vineland Social Maturity Scale';  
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
    this.histservice.getVinelandSocialMaturityScaleForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.histservice.submitVinelandSocialMaturityScaleForm(data).subscribe(response => {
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
      this.histservice.submitVinelandSocialMaturityScaleForm(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }
}
