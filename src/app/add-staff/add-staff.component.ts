import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-staff',
  templateUrl: './add-staff.component.html',
  styleUrls: ['./add-staff.component.scss']
})
export class AddStaffComponent implements OnInit {
  forms: any[] = [];
  title: string;
  submitButtonTitle = 'Submit';
  id: any;

  constructor( private router: Router,
    private historyservice:historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    // ApiService.addStaffEdit.subscribe((data: string) => {

    //   this.id = data;
    //   this.router.navigate(
    //     ['.'],
    //     {
    //       relativeTo: this.route,
    //       queryParams: { Id: data },
    //       queryParamsHandling: 'merge'
    //     });
    // });
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Staff';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        // this.editOrganiationDetails(params['ID']);
      }
      else {
        this.getField();
        this.title = 'Add Staff';
        this.submitButtonTitle = 'Submit';
      }
    });
  }
  getField(){
    this.historyservice.getAddStaffForm().subscribe(data=>{
      this.forms.push(data['result']);

    })
  }
  SubmitData(data) {
    // if(this.submitButtonTitle == 'Update')
      // data['ID'] = this.id;

    this.historyservice.submitStaffForm(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/staff']);
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      ApiService.closeModal12.next('1')
      // this.router.navigateByUrl('/organisation');
    });
  }

}
