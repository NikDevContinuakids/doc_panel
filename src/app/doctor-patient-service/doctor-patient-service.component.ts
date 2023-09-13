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
  // @ViewChild('addButton1') addButton1;

  @ViewChild('closebutton') closebutton;
  @ViewChild('closebutton1') closebutton1;



  constructor(private obj_doctorService: DoctorService,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    this.getField();
    this.getServiceDetails();
  }

  getField() {
    // this.id != id;

//     this.addButton.nativeElement.parentNode.removeEventListener('click' , (e) => {
//       e.stopPropagation();
// });
    // this.addButton.nativeElement.click()
//     this.addButton.nativeElement.parentNode.removeEventListener('click' , (e) => {
//       e.stopPropagation();
// });
    this.obj_doctorService.getDoctorPatientServiceField().subscribe(data => {
      this.submitButtonTitle = 'Submit';
      this.forms = [];
      this.forms.push(data['result']);
      // this.addButton1.nativeElement.click();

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
    if(this.submitButtonTitle == 'Update'){
      data['ID'] = this.id;

    this.obj_doctorService.submitDoctorPatientServiceData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.closePoup();
      this.getServiceDetails();
    });
  }else{
    this.obj_doctorService.submitDoctorPatientServiceData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.closePoup2();
      // document.getElementById('closebutton').click();
      this.getServiceDetails();
    });
  }
  }

  deleteService(id: number){
    if (confirm("Are you sure to delete this?")) {

    this.obj_doctorService.deleteServices(id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getServiceDetails();
    });
  }
  }

  editService(id: number){
    this.obj_doctorService.editService(id).subscribe(response => {
      this.id = id;
      this.submitButtonTitle = 'Update';
      this.forms = [];
      this.forms.push(response['result']);
      // this.getField();
      // this.addButton.nativeElement.click();
    });
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
  closePoup2() {
    if (this.closebutton) {
      this.closebutton1.nativeElement.click();
    }
  }
}
