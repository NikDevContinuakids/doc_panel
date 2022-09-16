import { Component, OnInit, ViewChild } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-patient-service',
  templateUrl: './doctor-patient-service.component.html',
  styleUrls: ['./doctor-patient-service.component.scss']
})
export class DoctorPatientServiceComponent implements OnInit {
  forms: any[] = [];
  columnData: any[] = [];
  rowData: any[] = [];
  submitButtonTitle = 'Submit';
  id: any;
  @ViewChild('addButton') addButton;

  constructor(private obj_doctorService: DoctorService,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    this.getField();
    this.getServiceDetails();
  }

  getField() {
    this.obj_doctorService.getDoctorPatientServiceField().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  getServiceDetails(){
    this.obj_doctorService.getServices().subscribe(data => {
      if(data['result'].length > 0){
        this.columnData = Object.keys(data['result'][0]);
        this.columnData.splice(0,1);
        this.rowData = data['result'];
      }
    });
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    this.obj_doctorService.submitDoctorPatientServiceData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getServiceDetails();
    });
  }

  deleteService(id: number){
    this.obj_doctorService.deleteServices(id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getServiceDetails();
    });
  }

  editService(id: number){
    this.obj_doctorService.editService(id).subscribe(response => {
      this.id = id;
      this.submitButtonTitle = 'Update';
      this.forms = [];
      this.forms.push(response['result']);
      this.addButton.nativeElement.click();
    });
  }
}
