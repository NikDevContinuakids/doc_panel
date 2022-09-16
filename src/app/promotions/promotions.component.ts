import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.scss']
})
export class PromotionsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];

  columnData: any[] = [];
  rowData: any[] = [];
  headerName: string;


  constructor(private histservice: historyService,
    private api: ApiService,
    private adService: AdService
  ) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    if (this.api.subscription3==undefined) {    
      this.api.subscription3 = this.api.    
      invokeFirstComponentFunction.subscribe(() => {    
        this.closePoup();
        this.getTableFields();  
      });    
    }   
  }

  getTableFields() {
    this.histservice.getPromotionsDtls().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  deleteOrganiationDetails(data) {
    try {
      if (confirm("Are you sure to delete this?")) {
        this.histservice.deletePromotions(data).subscribe(data => {
          alert(data['msg']);
          this.getTableFields();
        });
      }
    } catch (e) { }
  }

  openModal(headerName, id) {
    ApiService.promotionEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
  // openModals(headerName) {
  //   // ApiService.promotionEdit.next(id);
  //   this.headerName = headerName;
  //   this.addModelHeader.emit(headerName);
  // }


 

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
}
