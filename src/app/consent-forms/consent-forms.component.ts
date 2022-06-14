import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-consent-forms',
  templateUrl: './consent-forms.component.html',
  styleUrls: ['./consent-forms.component.scss']  
})  
export class ConsentFormsComponent implements OnInit {  
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  PID: string;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });

    this.getConsentDetails(this.PID);
  }

  getConsentDetails(PID) {
    this.patientService.getUploadedConsentForm(PID).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 2);
      this.rowData = data['result'];
    });
  }

  DeleteRow(ID) {
    if (confirm("Are you sure to delete this?")) {
      this.patientService.DeleteConsentForm(ID).subscribe(response => {
        alert(response.msg);
        this.getConsentDetails(this.PID);
      });
    }
  }

}
