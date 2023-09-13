import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-show-referred-by-doctor',
  templateUrl: './show-referred-by-doctor.component.html',
  styleUrls: ['./show-referred-by-doctor.component.scss']
})
export class ShowReferredByDoctorComponent implements OnInit {
  showSpinner = false;
  columnData = [];
  rowData = [];
  filterString= "";

  constructor( private histservice: historyService,
    private route: ActivatedRoute,private obj_DoctorService: DoctorService,
    private toast: NgToastService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      // this.Id = params['Id'];
    });
    // this.showSpinner = true;
    this.getDetails();
    this.userRightsData();

  }
  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let obj = {};
    obj['pageUrl'] ="referred-by";
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }

  getDetails(){
    this.histservice.getReferredDoctor().subscribe(data => {
      this.showSpinner = false;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }
  deleteDetails(data) {
    try {
      if (confirm("Are you sure to delete this?")) {
        this.histservice.deleteReferDoctor(data).subscribe(data => {
          if(data.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
          } else if(data.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
          }
                    this.getDetails();
        });
      }
    } catch (e) { }
  }
  // deleteDetails(Id: any){
  //   try {
  //     if(confirm("Are you sure to delete this?")) {
  //       this.histservice.deleteReferDoctor(Id).subscribe(response => {
  //         if(response.hasOwnProperty('msg')){
  //           this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //         } else if(response.hasOwnProperty('err')){
  //           this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //         }
  //         this.getDetails();
  //       });
  //     }
  //   } catch(e){}
  // }


}
