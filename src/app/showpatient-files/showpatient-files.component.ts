import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-showpatient-files',
  templateUrl: './showpatient-files.component.html',
  styleUrls: ['./showpatient-files.component.scss']
})

export class ShowpatientFilesComponent implements OnInit {   
  public searchflds: any[] = []; 
  public form: FormGroup;  
  columnData = [];  
  rowData = [];  
  PID: string;           
  constructor(
    private appointmentService: PatientAppointmentService,
    private route: ActivatedRoute
  ) { }
           
  ngOnInit() {  
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    ////this.getSearchField();  
    this.getPatientFiles();    
  }   
             
  getPatientFiles() {  
    this.appointmentService.getUploadedFile().subscribe(data => { 
      this.columnData = Object.keys(data['result'][0]); 
      this.columnData.splice(0, 1); 
      this.rowData = data['result'];   
    }); 
  }
     
  // getSearchField() {  
  //   this.appointmentService.getSearchPatientAppointmentForm().subscribe(data => {  
  //     this.searchflds.push(data['result']);  
  //     //alert(JSON.stringify(data['result']));  
  //   });  
  // }  

  // searchData(data) {
  //   /// alert(JSON.stringify(data));  
  //   this.appointmentService.getpatientAppointmentSearchDtls(data).subscribe(response => {
  //     this.columnData = Object.keys(response['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = response['result'];
  //   });
  // }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.appointmentService.DeleteUploadedFile(ID).subscribe(response => {
      alert(response.msg);
      this.getPatientFiles();   
    });
  }
  }

  // DownloadFile(ID) {
  //   this.appointmentService.DownloadUploadFile(ID).subscribe(response => {
  //     alert(response.msg);
  //   });
  //}

}
