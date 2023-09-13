import { Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import { MenuService } from '../common/services/menu.service';
// import { IcustomWindow, WindowRefService } from '../window-ref.service';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent  {

  // private _window:IcustomWindow;
  menus = this.menuService.getAll();
  show = false;
  // public rzp:any;
  // public options:any = {
  //   key:'',
  //   name:'suvakanta',
  //   description:'shopping',
  //   amount:100,
  //   prefill:{
  //     name:'suvakanta',
  //     email:''
  //   },

  //   notes:{},
  //   theme:{
  //     color: 'bufferToggle'
  //   },
  //   handler:this.paymentHandler.bind(this),
  //   modal:{
  //     ondismiss: (() => {
  //       this.zone.run(() => {

  //       })
  //     })
  //   }
  // };

  ads: AdItem[] = [];
  headerName = '';
  tabCount = 1;
  adminId
  // showSpinner = false;
  @ViewChild('closebutton') closebutton;
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  constructor(private histservice: historyService,
    private menuService: MenuService,
    private zone:NgZone,
    // private winRef:WindowRefService,
    private api: ApiService,
    private adService: AdService, private router: Router, private obj_DoctorService: DoctorService,) {
      // this._window =this.winRef.nativeWindow;
     }
     ngOnInit(): void {
      let tokn = localStorage.getItem('AuthToken');
      if(tokn==null){
        this.router.navigate(['/']);
      }
      else{
     
      this.adminId=JSON.parse(localStorage.getItem('adminId'))
      if(this.adminId){
        this.adminId=this.adminId
      }else{
        this.adminId=0

      }
      this.userRightsData();

      this.ads = this.adService.getAds();
      this.admin=[
        {
          "type": "button ",
          "label": "Reports",
          "target": "v-pills-reports",
          "MenuID": "v-pills-reports-tab",
          "routingUrl": "/admin/admin-details/reports",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Collection Reports",
          "target": "v-pills-collection-reports",
          "MenuID": "v-pills-collection-reports-tab",
          "routingUrl": "/admin/admin-details/collection-reports",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Referred By",
          "target": "v-pills-referredBy",
          "MenuID": "v-pills-referredBy-tab",
          "routingUrl": "/admin/admin-details/referredByDoctor",
          "path": ""
        },
        
        {
          "type": "button ",
          "label": "Organisation",
          "target": "v-pills-organisation",
          "MenuID": "v-pills-organisation-tab",
          "routingUrl": "/admin/admin-details/organisation",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Clinic",
          "target": "v-pills-clinic",
          "MenuID": "v-pills-clinic-tab",
          "routingUrl": "/admin/admin-details/clinic",
          "path": ""
        },
        // {
        //   "type": "button ",
        //   "label": "Room",
        //   "target": "v-pills-room",
        //   "MenuID": "v-pills-room-tab",
        //   "routingUrl": "/admin/admin-details/room",
        //   "path": ""
        // },
       
        {
          "type": "button ",
          "label": "Doctor",
          "target": "v-pills-doctor",
          "MenuID": "v-pills-doctor-tab",
          "routingUrl": "/admin/admin-details/doctor-details",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Therapist",
          "target": "v-pills-therapist",
          "MenuID": "v-pills-therapist-tab",
          "routingUrl": "/admin/admin-details/therapist",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Add Staff",
          "target": "v-pills-addStaff",
          "MenuID": "v-pills-addStaff-tab",
          "routingUrl": "/admin/admin-details/staff",
          "path": ""
        },
        {
          "type": "button ",
          "label": "User Right Details",
          "target": "v-pills-userRightDetails",
          "MenuID": "v-pills-userRightDetails-tab",
          "routingUrl": "/admin/admin-details/user-rights-details",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Create Policy",
          "target": "v-pills-assignPolicy",
          "MenuID": "v-pills-assignPolicy-tab",
          "routingUrl": "/admin/admin-details/policy-details",
          "path": ""
        },
        {
          "type": "button ",
          "label": "Add User",
          "target": "v-pills-userDetails",
          "MenuID": "v-pills-userDetails-tab",
          "routingUrl": "/admin/admin-details/user-details",
          "path": ""
        },
       
        {
          "type": "button ",
          "label": "Add Partner Orgs",
          "target": "v-pills-partnerOrgs",
          "MenuID": "v-pills-partnerOrgs-tab",
          "routingUrl": "/admin/admin-details/partner-orgs",
          "path": ""
        }
       
      ]
      }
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
      pageUrl = this.router.url.split('/');
      pageUrl = pageUrl[2];
      let obj = {};
      obj['pageUrl'] = pageUrl;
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
        }else{
          if(this.adminId==0){
            this.router.navigate(['/admin/admin-details/reports'])

          }
        }
      });
    }
    adminButton(adminId,routingUrl){
      
localStorage.setItem('adminId',JSON.stringify(adminId))
// if(adminId==0){
  this.router.navigate([routingUrl])

// }else{
//   this.router.navigate(['/admin/admin-details/referredByDoctor'])
// }
    }
  
    //  initpay():void{
    //   
    //   this.rzp=new this.winRef.nativeWindow['Razorpay'](this.options);
    //   this.rzp.open();
    //  }

     paymentHandler(res:any){
      this.zone.run(()=>{

      });
     }
    public admin: any[] = [];

 goBack(){
  this.router.navigate(['/dashboard'])
 }


}



