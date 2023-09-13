import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-patient-investigation',
  templateUrl: './patient-investigation.component.html',
  styleUrls: ['./patient-investigation.component.scss'],
})
export class PatientInvestigationComponent implements OnInit {
  forms: any[] = [];
  myFiles: any[] = [];
  formData: any;
  submitButtonTitle: string = 'Submit';
  id: any;
  PID: any;
  @ViewChild('closebutton') closebutton;

  constructor(
    private obj_patientService: PatientService,
    private toast: NgToastService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['queryParams']) {
        let obj = JSON.parse(params['queryParams']);
        this.id = obj['ID'];
        this.PID = obj['PID'];
      }
    });

    this.getAddInspectionsForm();
  }

  getAddInspectionsForm() {
    this.obj_patientService.getAddInspectionsForm().subscribe((response) => {
      this.forms.push(response['result']);
    });
  }

  onFileChange(event: any) {
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    data['ID'] = this.id;
    data['PID'] = this.PID;
    this.formData = new FormData();
    this.formData.append('data', JSON.stringify(data));
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append('files[]', this.myFiles[i], this.myFiles[i].name);
    }

    this.obj_patientService.submitData(this.formData).subscribe((response) => {
      if (response.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: response['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else if (response.hasOwnProperty('err')) {
        this.toast.error({
          detail: 'Error Message',
          summary: response['err'],
          duration: ApiService.PopupTimeout,
        });
      }
      this.closePoup();
    });
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
}
