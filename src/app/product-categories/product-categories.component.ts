import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-product-categories',
  templateUrl: './product-categories.component.html',
  styleUrls: ['./product-categories.component.scss']
})
export class ProductCategoriesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];
  public forms: any[] = [];
  headerName: string;
  columnData :any[] = [];
  rowData :any[] = [];
  filterString= "";
  constructor(private histservice: historyService,
    private adService: AdService,
    private api: ApiService,
    private toast: NgToastService,

    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    ApiService.closeModal3.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getTableFields();
      }
    });
  }

  getTableFields() {
    this.histservice.getproductCatalogCategory().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }



  deleteproductCatalogCategory(data){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.histservice.deleteproductCatalogCategory(data).subscribe(data => {
          if(data.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
          } else if(data.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
          }  
                     this.getTableFields();
        });
      }
    } catch(e){}
  }

  openModal(headerName, id) {
    ApiService.productCategoryEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  ActivateproductCatalogCategory(ID: number){
    this.histservice.ActivateproductCatalogCategory(ID).subscribe(data => {
      if(data.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
      } else if(data.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
      }         // this.getTableFields();
    });
  }
}
