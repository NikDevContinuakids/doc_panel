import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-doctor-referred-by',
  templateUrl: './doctor-referred-by.component.html',
  styleUrls: ['./doctor-referred-by.component.scss']
})
export class DoctorReferredByComponent implements OnInit {
  forms: any[]=[];
  submitButtonTitle = 'Submit';
  title: string;
  Id: any;
  routingId=false
  constructor(      private api: ApiService,
    private toast:NgToastService,
    private route:ActivatedRoute,
    private router:Router,
    private histservice: historyService,
    ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Organisation';
        this.submitButtonTitle = 'Update';
        this.Id = params['ID'];
        this.editDetails(params['ID']);
      }
      else {
        this.getField();
        this.title = 'Add Doctor';
        this.submitButtonTitle = 'Submit';
      }
    });
    if(this.router.url=='/patient/referredByDoctor'){
      this.routingId=true
    }else{
      this.routingId=false

    }
    }
  getField() {
    this.histservice.addReferredDoctorForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }
  editDetails(Id) {
    this.histservice.editReferredDoctorForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }
  // editDetails(Id: any){
  //   try {
  //       this.histservice.editReferredDoctorForm(Id).subscribe(data => {

  //       });
  //   } catch(e){}
  // }
  SubmitData(data) {
    // if(this.submitButtonTitle == 'Update')
      data['Id'] = this.Id;

    this.histservice.addReferredDoctor(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/referredByDoctor'])
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      // this.router.navigateByUrl('/organisation');
    });
  }
}
//
// deleteReferDoctor
// getReferredDoctor
