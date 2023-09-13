import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { RoomregistrationService } from 'src/app/common/services/room-registration.service';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-room-registration',
  templateUrl: './room-registration.component.html',
  styleUrls: ['./room-registration.component.scss']
})

export class RoomRegistrationComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private roomService: RoomregistrationService,
    private toast: NgToastService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Room';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add Room';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.roomService.getRoomEditForm(ID).subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  getFormFields() {
    this.roomService.getRoomForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      this.roomService.submitData(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          this.router.navigate(['/admin/admin-details/room'])
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    }
    else{
      this.roomService.submitData(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          this.router.navigate(['/admin/admin-details/room'])
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // alert(response.data.RoomId + ' : ' + response.msg);
      });
    }
  }
}
