import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-product-packages',
  templateUrl: './product-packages.component.html',
  styleUrls: ['./product-packages.component.scss']
})
export class ProductPackagesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  ads: AdItem[] = [];
  @ViewChild('closebutton') closebutton;


  public consult: any[] = [];
  form: any[] = [];
  selectedName: any;
  selectedType: any;
  headerName: string;

  constructor(private histService: historyService,
    private api: ApiService,
    private adService: AdService
    ) { }

  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getDetails();
    if (this.api.subscription4==undefined) {    
      this.api.subscription4 = this.api.    
      invokeFirstComponentFunctionn.subscribe(() => {    
        this.closePoup();
        this.getDetails();  
      });    
    }   
  }

  showData = this.form.values()

  viewPackage(index, item) {
    //set data here
    this.selectedName = item.name;
    this.selectedType = item.type;
    // Renames button text to Joined on clicked
  }

  getDetails() {
    this.histService.getServicePackage().subscribe(response => {
      this.form = response['result'];
    });
  }

  viewData: any = [];
  openModals(id: number) {
    this.viewData = this.form.filter(x => x['Id'] === id);
    this.headerName = 'View Details'; 
  }

  // openModal(headerName) {
  //   this.addModelHeader.emit(headerName);
  // }
  openModal(headerName, id) {
    ApiService.packageEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
}
