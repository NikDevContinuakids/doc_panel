import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-registration',
  templateUrl: './doctor-registration.component.html',
  styleUrls: ['./doctor-registration.component.scss']
})

export class DoctorRegistrationComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  title: string;
  id: any;
  status: boolean = true;

  constructor( private doctorService: DoctorService,
              private route: ActivatedRoute,
              private router: Router,
              private toast: NgToastService,) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Doctor Details';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        this.editDoctorDetails(params['ID']);
      }
      else {
        this.getFields();
        this.title = 'Add Doctor Details';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  getFields() {
    this.doctorService.getFormfields().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    data['status'] = this.status;
    this.doctorService.submitData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/doctor-details'])
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  editDoctorDetails(doctorId: any) {
    try {
      this.doctorService.editDoctorDetails(doctorId).subscribe(data => {
        this.forms.push(data['result']);
      });
    } catch(e){}
  }
}
