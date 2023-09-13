import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { NgToastService } from 'ng-angular-popup';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];
  public forms: any[] = [];
  headerName: string;
  columnData:any[]=[];
  rowData:any[] = [];
  filtered;
  filterString= "";
  constructor( private histservice: historyService,
    private adService: AdService,
    private api: ApiService,
    private toast: NgToastService,
    private route: ActivatedRoute) { }

  ngOnInit(): void {

    this.ads = this.adService.getAds();

    this.getTableFields();
    ApiService.closeModal4.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getTableFields();
        // this.onFilterChange();

      }
    });

    // this.onFilterChange();




  }
  deleteproductCatalog(data){
    try{
      if(confirm("Are you sure to delete this")){
        this.histservice.deleteproductCatalog(data).subscribe(data=>{
          if(data.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
          } else if(data.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
          }  
                    this.getTableFields();
        })
      }
    }catch(e){}
  }

  getTableFields() {
    this.histservice.getproductCatalogPro().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
      // this.filtered = this.rowData.filter((item) => this.isMatch(item));

    });
  }


  // onFilterChange() {
  //   this.filtered = this.rowData.filter((item) => this.isMatch(item));
  // }

  // isMatch(item) {
  //   if (item instanceof Object) {
  //     return Object.keys(item).some((hk) => this.isMatch(item[hk]));
  //   } else {
  //     return item.toString().indexOf(this.filterString) > -1
  //   }
  // }


  openModal(headerName, id) {
    ApiService.productAboutEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
  // openModal(headerName){
  //   this.addModelHeader.emit(headerName);
  // }

}
