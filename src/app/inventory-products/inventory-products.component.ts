import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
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
  @Output() closeModal = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  // @ViewChild('closebutton') closebutton;
  @ViewChild('closebutton', { static: true }) closebutton: ElementRef;

  ads: AdItem[] = [];
  columnData:any[]=[];
  rowData:any[]=[];
  headerName: string;
  modalVisible = false;
  filtered;
  filterString= "";


  constructor( private histservice: historyService,
    private adService: AdService,
    private api: ApiService
    ) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    ApiService.closeModal7.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getTableFields();
      }
    });
  }

  getTableFields() {
    this.histservice.getInventoryProductDtls().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
      // this.filtered = this.rowData.filter((item) => this.isMatch(item));

    });
  }

  // isMatch(item) {
  //   if (item instanceof Object) {
  //     return Object.keys(item).some((hk) => this.isMatch(item[hk]));
  //   } else {
  //     return item.toString().indexOf(this.filterString) > -1
  //   }
  // }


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
