import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-inventory-products',
  templateUrl: './inventory-products.component.html',
  styleUrls: ['./inventory-products.component.scss']
})
export class InventoryProductsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];
  columnData:any[]=[];
  rowData:any[]=[];
  headerName: string;
  modalVisible = false;
 


  constructor( private histservice: historyService,
    private adService: AdService,
    private api: ApiService
    ) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    if (this.api.subscription5==undefined) {    
      this.api.subscription5 = this.api.    
      invokeFirstComponentFunction.subscribe(() => {    
        this.closePoup();
        this.getTableFields();  
      });    
    }   
  }

  getTableFields() {
    this.histservice.getInventoryProductDtls().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }


  openModal(headerName, id) {
    ApiService.deductQuantity.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  openModals(headerName, id) {
    ApiService.addQuantity.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
    // this.modalVisible = true;


  }


  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
  
}
