import { Component, OnInit, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-product-and-service',
  templateUrl: './product-and-service.component.html',
  styleUrls: ['./product-and-service.component.scss']
})
export class ProductAndServiceComponent implements OnInit {
  ads: AdItem[] = [];
  headerName = '';
  @ViewChild('closebutton') closebutton;
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  forms: any;
  showSpinner = false;
  constructor(private histservice: historyService,
    private api: ApiService,
    private adService: AdService,private obj_DoctorService: DoctorService) { }

  public products: any[] = [];

  ngOnInit(): void {
    this.showSpinner=true;
    this.ads = this.adService.getAds();
this.userRightsData();
    this.getMenuItems();
     ApiService.closeModal7.subscribe((data) => {
      if(data) {
        this.closePoup();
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
      obj['pageUrl'] = 'ProductandServic';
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

  getMenuItems() {
    this.histservice.getProductMenu().subscribe(response => {
      this.showSpinner=false;
      this.products = response['result'];
      // alert(JSON.stringify(data['result']));
    });
  }



  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  // addModelHeader(headerName) {
  //   this.headerName = headerName;
  //   this.AdBannerCom.loadComponent(headerName);
  // }
  addModelHeader(headerName) {
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
}
