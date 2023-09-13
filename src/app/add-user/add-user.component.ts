import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss'],
})

export class AddUserComponent implements OnInit {
  forms: any[] = [];
  submitButtonTitle = 'Submit';
  title: string;
  id: number;
  routingUrl;
  showData;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toast: NgToastService,
    private userRightsService: UserRigthsService
  ) {}

  ngOnInit(): void {
    
    this.routingUrl=this.router.url.split('/')
    this.routingUrl=this.routingUrl[1]
    if(this.routingUrl=="admin"){
      this.showData=false
    }else{
      this.showData=true

    }
    this.route.queryParams.subscribe((params) => {
      if (params['ID']) {
        this.title = 'Edit User';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        this.editUserDetails(params['ID']);
      } else {
        this.getField();
        this.title = 'Add User';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  getField() {
    this.userRightsService.AddCreateUserForm().subscribe((data) => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data){
    if(this.submitButtonTitle == 'Update')
    data['ID'] = this.id;

    this.userRightsService.SubmitData(data).subscribe(response=> {
      if(response.hasOwnProperty('msg')) {
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        if(this.showData){
          this.router.navigateByUrl('/admin/admin-details/user-details');

        }else{
          this.router.navigateByUrl('/admin/admin-details/user-details');

        }
      } else {
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  editUserDetails(userId: any) {
    try {
      this.userRightsService.getFieldForEdit({'Id' : userId}).subscribe(data => {
        this.forms.push(data['result']);
        // this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
        // this.router.navigateByUrl('/master/user-details');
      });
    } catch(e){}
  }
}
