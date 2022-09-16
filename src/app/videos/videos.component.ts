import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-videos',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent implements OnInit {

  public forms: any[] = [];
  public formdata: FormGroup;
 

  ID: string; 
  PID: string; 

  constructor( private histservice: historyService) { }

  ngOnInit(): void {
    this.formdata= new FormGroup ({
      video : new FormControl()
    });
   this.getFormFields();
  }
  getFormFields() {
    this.histservice.AddServicePackageVideoLink().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }

  SubmitData(data) {   
    debugger;
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.histservice.submitServicePackageVideo(data).subscribe(response => {  
        alert(response.msg);       
      });     
    }  
    else{  
      data["PID"] =this.PID;
      this.histservice.submitServicePackageVideo(data).subscribe(response => {  
        alert(response.msg);       
      });  
    }      
  } 

}
