import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-add-consent-forms',
  templateUrl: './add-consent-forms.component.html',
  styleUrls: ['./add-consent-forms.component.scss']
})
export class AddConsentFormsComponent implements OnInit {
  public forms: any[] = [];
   myFiles: any[] = [];
   formData: any;
   PID: string;
  submitButtonTitle: string;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private router: Router,

    private toast: NgToastService,
  ) { }

  ngOnInit() {
    debugger;
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });

    this.submitButtonTitle = 'Submit';
    this.getField();
  }

  getField() {
    this.patientService.getConcentForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif','png'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    debugger;
     this.formData = new FormData();
    this.formData.append('PID', this.PID);
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
    }
    this.patientService.addConsentForm(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){

        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['patient/show-patient-profile'],{queryParams:{PID:this.PID}});

      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }
}


