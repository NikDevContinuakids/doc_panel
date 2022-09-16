import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];
  public forms: any[] = [];
  headerName: string;


  // showComponent = false;
  constructor(
    private histservice: historyService,
    private adService: AdService,
    private api: ApiService,
    private route: ActivatedRoute) { }
    columnData :any[] = [];
    rowData :any[] = [];
  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    if (this.api.subsVar==undefined) {    
      this.api.subsVar = this.api.    
      invokeFirstComponentFunction.subscribe(() => {    
        this.closePoup();
        this.getTableFields();  
      });    
    }   
  }

  getTableFields() {
    this.histservice.getServiceCategory().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  deleteOrganiationDetails(data){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.histservice.deleteServiceCategory(data).subscribe(data => {
          alert(data['msg']);
          this.getTableFields();
        });
      }
    } catch(e){}
  }

  // addCategory(){
    // this.showComponent = !this.showComponent;
      //  this.route.navigate(['/app-add-category']);
  // }

  // openModal(headerName){
  //   this.addModelHeader.emit(headerName);
  // }

  openModal(headerName, id) {
    ApiService.categoryEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  changeUserStatus(ID: number){
    this.histservice.changeCategoryStatus(ID).subscribe(data => {
      alert(data['msg']);
      this.getTableFields();
    });
  }
}
