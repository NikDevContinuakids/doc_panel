import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-add-therapist',
  templateUrl: './add-therapist.component.html',
  styleUrls: ['./add-therapist.component.scss']
})
export class AddTherapistComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  title: string;
  submitButtonTitle: string;
  constructor(private doctorService: DoctorService, private route: ActivatedRoute,private toast: NgToastService,
    private router:Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        // this.EditData(this.ID);
        this.title = 'Edit Therapist';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add Therapist';
        this.submitButtonTitle = 'Submit';
      }
    })
  }
  getFormFields() {
    this.doctorService.getAddTherapistForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      this.doctorService.submitTherapistForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          this.router.navigate(['/admin/admin-details/therapist'])
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    }
    else{
      this.doctorService.submitTherapistForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          this.router.navigate(['/admin/admin-details/therapist'])
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // alert(response.data.RoomId + ' : ' + response.msg);
      });
    }
  }

}
