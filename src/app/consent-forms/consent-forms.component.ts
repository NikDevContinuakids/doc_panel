import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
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
    private route: ActivatedRoute,
    private toast: NgToastService,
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
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        this.getConsentDetails(this.PID);
      });
    }
  }

  public DownloadFile(ID):void {
    this.patientService.DownloadUploadConsentFile(ID).subscribe(response => {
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
