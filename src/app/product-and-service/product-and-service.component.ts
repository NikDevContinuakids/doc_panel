import { Component, OnInit, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';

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

  constructor(private adService: AdService) { }

  public products : any[] = [];

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.products=[
      {
        "type": "button ",
        "label": "Services",
        "target": "v-pills-services",
        "MenuID": "v-pills-services-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Products Catalogs",
        "target": "v-pills-products",
        "MenuID": "v-pills-products-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Promotions",
        "target": "v-pills-promotions",
        "MenuID": "v-pills-promotions-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Packages",
        "target": "v-pills-packages",
        "MenuID": "v-pills-packages-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Inventory",
        "target": "v-pills-inventory",
        "MenuID": "v-pills-inventory-tab",
        "path": ""
      }
    ]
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
