import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  // showModal:boolean = false;
  @Output() addModelHeader = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;
  ads: AdItem[] = [];
  public forms: any[] = [];
  headerName: string;

  constructor( private histservice: historyService,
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

  deleteServicePackage(data){
    try{
      if(confirm("Are you sure to delete this")){
        this.histservice.deleteServicePackage(data).subscribe(data=>{
          alert(data['msg']);
          this.getTableFields();
        })
      }
    }catch(e){}
  }
  getTableFields() {
    this.histservice.getServicePro().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,2);
      this.rowData = data['result'];
    });
  }
  // parent= this.closePoup();

  // openModal(headerName){
  //   this.addModelHeader.emit(headerName);
  // }

  openModals(headerName, id) {
    // this.showModal=false;
    ApiService.serviceEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
    // this.getTableFields();

  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
}
