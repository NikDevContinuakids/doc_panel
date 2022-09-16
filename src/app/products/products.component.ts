import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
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
  constructor( private histservice: historyService,
    private adService: AdService,
    private api: ApiService,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    if (this.api.subscription2==undefined) {    
      this.api.subscription2 = this.api.    
      invokeFirstComponentFunction.subscribe(() => {    
        this.closePoup();
        this.getTableFields();  
      });    
    }   
    // this.columnData=[
    //   {
    //     "headername":"Item name"
    //   },
    //   {
    //     "headername":"Item Type"
    //   },
    //   {
    //     "headername":"Validations"
    //   },
    //   {
    //     "headername":"MRP"
    //   },
    //   {
    //     "headername":"Discount"
    //   }
    // ]



  }
  deleteproductCatalog(data){
    try{
      if(confirm("Are you sure to delete this")){
        this.histservice.deleteproductCatalog(data).subscribe(data=>{
          alert(data['msg']);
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
    });
  }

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
