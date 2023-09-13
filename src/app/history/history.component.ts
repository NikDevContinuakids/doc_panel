import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})

export class HistoryComponent  implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];
  ads: AdItem[] = [];

  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  constructor(
    private adService: AdService,

    private histservice: historyService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.getFormFields();
    this.ads = this.adService.getAds();

  }

  getFormFields() {
    
    this.histservice.gethistorycards().subscribe(data => {
      this.forms.push(data['result']);
     
      
    });
  }
  headerName;

  openModal(obj){
    
    // this.addModelHeader.emit(headerName);
    ApiService.historyCardData.next(obj['id']);
    this.headerName=obj['headerName']

    this.AdBannerCom.loadComponent(this.headerName);
  }
  
}
