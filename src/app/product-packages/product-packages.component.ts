import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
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
  @Output() closeModal = new EventEmitter();
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  ads: AdItem[] = [];
  @ViewChild('productclosebutton', { static: true }) productclosebutton: ElementRef;
  // @ViewChild('closebutton') closebutton;


  public consult: any[] = [];
  form: any[] = [];
  forms2: any[] = [];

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
    ApiService.closeModal6.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getDetails();
      }
    });
    // if (this.api.subscription4==undefined) {
    //   this.api.subscription4 = this.api.
    //   ApiService.invokeFirstComponentFunction.subscribe(() => {
    //     this.closePoup();
    //     this.getDetails();
    //   });
    // }
  }

  // ngAfterViewInit() {
  //   const event = new MouseEvent('click', {
  //     view: window,
  //     bubbles: true,
  //     cancelable: true
  //   });

  //   this.closebuttonele.nativeElement.dispatchEvent(event);
  // }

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
      let packageName = response.result[0]['name'];
      let sessions = response.result[0]['sessions'];
      let validity = response.result[0]['sesvaliditysions'];
      localStorage.setItem('packageName',JSON.stringify(packageName));
      // let serviceName = response.result[0]['serviceName'];
      // localStorage.setItem('serviceName',JSON.stringify(serviceName));
      // let price = response.result[0]['price'];
      // localStorage.setItem('price',JSON.stringify(price));
      // let sessions = response.result[0]['sessions'];
      // localStorage.setItem('sessions',JSON.stringify(sessions));
      // let totalCost = response.result[0]['totalCost'];
      // localStorage.setItem('totalCost',JSON.stringify(totalCost));
      // let packagePrice = response.result[0]['packagePrice'];
      // localStorage.setItem('packagePrice',JSON.stringify(packagePrice));
      // let tax = response.result[0]['tax'];
      // localStorage.setItem('tax',JSON.stringify(tax));
      // let total = response.result[0]['total'];
      // localStorage.setItem('total',JSON.stringify(total));
      // let status = response.result[0]['status'];
      // localStorage.setItem('status',JSON.stringify(status));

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
    
    this.histService.EditServicePackageForms(id).subscribe(data=>{
      let package1 = data.result[0]['name'];
      localStorage.setItem('package1',JSON.stringify(package1));
      // if (data.hasOwnProperty('result')) {
      //   this.forms2 = [];
      //   this.forms2.push(data['result']);
      // }
    });
    ApiService.packageEdit.next(id);
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }

  closePoup() {
    if (this.productclosebutton) {
      this.productclosebutton.nativeElement.click();
    }
  }
}
