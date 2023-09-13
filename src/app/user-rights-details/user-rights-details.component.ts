import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-user-rights-details',
  templateUrl: './user-rights-details.component.html',
  styleUrls: ['./user-rights-details.component.scss']
})

export class UserRightsDetailsComponent implements OnInit {
  showData=true;
  ads: AdItem[] = [];
  headerName = '';
  columnData: any[];
  rowData: any[];
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  filterString= "";

  constructor(private adService: AdService,
    private userRightsService: UserRigthsService,
    private toast: NgToastService,
    private obj_DoctorService: DoctorService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.getPolicyDetails();
    this.ads = this.adService.getAds();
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
    // let pageUrl;
    // pageUrl = this.router.url.split('/');
    // pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] = "user-right-details";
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

  getPolicyDetails() {
    this.userRightsService.getPolicyDetails().subscribe(response => {
      this.columnData = Object.keys(response['result'][0]).filter(x => x != 'PolicyId');
      this.rowData = response['result'];
    });
  }

  openModal(headerName) {
    this.headerName = headerName;
    if(this.AdBannerCom){
    this.AdBannerCom.loadComponent(headerName);
    }
  }

  deletePolicy(policyId: number){
    
    this.userRightsService.deletePolicyDetails(policyId).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getPolicyDetails();
    });
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
      this.getPolicyDetails();
    }
  }
}
