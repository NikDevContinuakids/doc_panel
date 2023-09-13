import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgToastComponent, NgToastService } from 'ng-angular-popup';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-staff',
  templateUrl: './staff.component.html',
  styleUrls: ['./staff.component.scss']
})
export class StaffComponent implements OnInit {
  columnData = [];
  rowData = [];
  headerName: string;
  filterString= "";

  @Output() addModelHeader = new EventEmitter();

  @ViewChild('closebutton') closebutton;
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  ads: AdItem[] = [];

  constructor(private historyservice:historyService,
    private toast:NgToastService,
    private obj_DoctorService: DoctorService,
    private adService: AdService) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
this.userRightsData()
    this.getStaffDetails();
    ApiService.closeModal12.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getStaffDetails();
      }
    });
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
    obj['pageUrl'] ="staff";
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

  getStaffDetails() {
    
    this.historyservice.getStaffs().subscribe(data => {

      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  deleteStaff(staffId: any){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.historyservice.deleteStaffs(staffId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getStaffDetails();
        });
      }
    } catch(e){}
  }
  openModal(headerName, id) {
    ApiService.addStaffEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

}
