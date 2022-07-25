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
  blob: any;
  constructor(
    private appointmentService: PatientAppointmentService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    this.getPatientFiles(this.PID);
  }

  getPatientFiles(PID) {
    this.appointmentService.getUploadedFile(PID).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  DeleteRow(ID) {
    if (confirm("Are you sure to delete this?")) {
      this.appointmentService.DeleteUploadedFile(ID).subscribe(response => {
        alert(response.msg);
        this.getPatientFiles(this.PID);
      });
    }
  }

 public DownloadFile(ID):void {
    this.appointmentService.DownloadUploadFile(ID).subscribe(response => {
    this.downloadbase64(response.fbstring,response.fname,response.fext);
    });
  }

  downloadbase64(base64String, fileName,fext) {
    const source = `data:application/${fext};base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.${fext}`
    link.click();
  }
  
}


