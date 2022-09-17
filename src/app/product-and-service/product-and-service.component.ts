import { Component, OnInit, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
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

  constructor(private histservice: historyService,
    private api: ApiService,
    private adService: AdService) { }

  public products: any[] = [];

  ngOnInit(): void {
    this.ads = this.adService.getAds();

    this.getMenuItems();
     ApiService.closeModal7.subscribe((data) => {  
      if(data) {
        this.closePoup();
      }      
    });  
  }

  getMenuItems() {
    this.histservice.getProductMenu().subscribe(response => {
      this.products = response['result'];
      // alert(JSON.stringify(data['result'])); 
    });
  }



  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  addModelHeader(headerName) {
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
}
