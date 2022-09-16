import { Component, OnInit, ViewChild } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-user-rights-details',
  templateUrl: './user-rights-details.component.html',
  styleUrls: ['./user-rights-details.component.scss']
})

export class UserRightsDetailsComponent implements OnInit {
  ads: AdItem[] = [];
  headerName = '';
  columnData: any[];
  rowData: any[];
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;

  constructor(private adService: AdService,
    private userRightsService: UserRigthsService,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    this.getPolicyDetails();
    this.ads = this.adService.getAds();
  }

  getPolicyDetails() {
    this.userRightsService.getPolicyDetails().subscribe(response => {
      this.columnData = Object.keys(response['result'][0]).filter(x => x != 'PolicyId');
      this.rowData = response['result'];
    });
  }

  addModelHeader(headerName) {
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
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
