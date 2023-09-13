import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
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
  columnData :any[] = [];
  rowData :any[] = [];
  filtered;
  filterString= "";
  constructor( private histservice: historyService,
    private obj_DoctorService: DoctorService,
    private router: Router,
    private adService: AdService,
    private api: ApiService,
    private toast: NgToastService,
    private route: ActivatedRoute) { }



  ngOnInit(): void {
    this.ads = this.adService.getAds();
    this.getTableFields();
    ApiService.closeModal2.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getTableFields();
      }
    });
    this.userRightsData();
  }


  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let pageUrl;
    let pageUrl2;
    pageUrl = this.router.url.split('/');
    pageUrl = pageUrl[2];
    if(pageUrl=="ProductAndServic"){
      pageUrl2=pageUrl
    }else{
      pageUrl2=pageUrl.split('?')
      pageUrl2=pageUrl2[0];
    }

    let obj = {};
    obj['pageUrl'] = pageUrl2;
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }

  deleteServicePackage(data){
    try{
      if(confirm("Are you sure to delete this")){
        this.histservice.deleteServicePackage(data).subscribe(data=>{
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
    this.histservice.getServicePro().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
      // this.filtered = this.rowData.filter((item2) => this.isMatch(item2));
    });
  }

  // isMatch(item2) {
  //   if(item2){
  //   if (item2 instanceof Object) {
  //     return Object.keys(item2).some((hk) => this.isMatch(item2[hk]));
  //   } else {
  //     return item2.toString().indexOf(this.filterString) > -1
  //   }
  //  }
  // }

  // parent= this.closePoup();

  // openModal(headerName){
  //   this.addModelHeader.emit(headerName);
  // }

  openModal(headerName, id) {
    // this.showModal=false;
    ApiService.serviceEdit.next(id);
    // ApiService.preTreatmentEdit.next(id)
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
