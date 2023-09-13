// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-show-patient-profile',
//   templateUrl: './show-patient-profile.component.html',
//   styleUrls: ['./show-patient-profile.component.scss']
// })
// export class ShowPatientProfileComponent implements OnInit {
//   public Profiles: any[] = [];

//   constructor() { }

//   ngOnInit(): void {
//     this.getMenuItems();
//   }


//   getMenuItems(){
//     this.Profiles=[
//       {
//         "type": "button ",
//         "label": "Edit Profile",
//         "target": "v-pills-editProfile",
//         "MenuID": "v-pills-editProfile-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Add Appointment",
//         "target": "v-pills-appointment",
//         "MenuID": "v-pills-appointment-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Upload Files",
//         "target": "v-pills-upload",
//         "MenuID": "v-pills-upload-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Add Credit",
//         "target": "v-pills-credit",
//         "MenuID": "v-pills-credit-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Consent Forms",
//         "target": "v-pills-consent",
//         "MenuID": "v-pills-consent-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Add Package",
//         "target": "v-pills-package",
//         "MenuID": "v-pills-package-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Add Invoice",
//         "target": "v-pills-invoice",
//         "MenuID": "v-pills-invoice-tab",
//         "path": ""
//       },
//       // {
//       //   "type": "button ",
//       //   "label": "Profile",
//       //   "target": "v-pills-profile",
//       //   "MenuID": "v-pills-profile-tab",
//       //   "path": ""
//       // },
//       {
//         "type": "button ",
//         "label": "Add Coupon",
//         "target": "v-pills-coupon",
//         "MenuID": "v-pills-coupon-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Partner Orgs",
//         "target": "v-pills-partnerOrgs",
//         "MenuID": "v-pills-partnerOrgs-tab",
//         "path": ""
//       },
//       {
//         "type": "button ",
//         "label": "Loyalty Bonus",
//         "target": "v-pills-loyaltyPoints",
//         "MenuID": "v-pills-loyaltyPoints-tab",
//         "path": ""
//       }
//     ]
//   }

//   // showParticularPatientAppointment(){
//   //   this.patientService.showParticularPatientAppointment(this.PID).subscribe(x=>{
//   //     this.router.navigate(['/master/patient-appointments']);
//   //   })
//   // }

// }

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-show-patient-profile',
  templateUrl: './show-patient-profile.component.html',
  styleUrls: ['./show-patient-profile.component.scss']
})
export class ShowPatientProfileComponent implements OnInit {
  public Profiles: any[] = [];
  ID: any;
  UHID;
  patientName;
  constructor(private route:ActivatedRoute, private obj_DoctorService: DoctorService,
    private router: Router,) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ID = params['PID'];
      localStorage.setItem('routingPID',this.ID);
      this.UHID= localStorage.getItem('uhid')
      this.patientName= localStorage.getItem('patientName')

    });
       this.getMenuItems();
       this.dummyData();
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
    pageUrl = this.router.url.split('/');
    pageUrl = pageUrl[2].split('?');
    pageUrl = pageUrl[0];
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
      }
    });
  }



  menuData;
  getMenuItems(){
    
    this.menuData = JSON.parse(localStorage.getItem('clickDataEvent'));

    this.Profiles=[
      {
        "type": "button ",
        "label": "Edit Profile",
        "target": "v-pills-editProfile",
        "MenuID": "v-pills-editProfile-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"editProfile"
      },
      {
        "type": "button ",
        "label": "Add Appointment",
        "target": "v-pills-appointment",
        "MenuID": "v-pills-appointment-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"appoint"
      },
      {
        "type": "button ",
        "label": "Upload Files",
        "target": "v-pills-upload",
        "MenuID": "v-pills-upload-tab",
        "path": "",
        "rightsDataView": true,
        "urlId":"files"
      },
      {
        "type": "button ",
        "label": "Add Credit",
        "target": "v-pills-credit",
        "MenuID": "v-pills-credit-tab",
        "path": "",
        "rightsDataView": true,
        "urlId":"credit"
      },
      {
        "type": "button ",
        "label": "Consent Forms",
        "target": "v-pills-consent",
        "MenuID": "v-pills-consent-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"consentForm"
      },
      {
        "type": "button ",
        "label": "Add Package",
        "target": "v-pills-package",
        "MenuID": "v-pills-package-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"package"
      },
      {
        "type": "button ",
        "label": "Add Invoice",
        "target": "v-pills-invoice",
        "MenuID": "v-pills-invoice-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"invoice"
      },
      {
        "type": "button ",
        "label": "Add Coupon",
        "target": "v-pills-coupon",
        "MenuID": "v-pills-coupon-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"coupon"
      },
      {
        "type": "button ",
        "label": "Partner Orgs",
        "target": "v-pills-partnerOrgs",
        "MenuID": "v-pills-partnerOrgs-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"partner"
      },
      {
        "type": "button ",
        "label": "Loyalty Bonus",
        "target": "v-pills-loyaltyPoints",
        "MenuID": "v-pills-loyaltyPoints-tab",
        "path": "",
        "rightsDataView": false,
        "urlId":"loyalty"
      }
    ]
  }
  getUrlId(id){
    
// this.menuData=id
localStorage.removeItem('clickDataEvent')
localStorage.setItem('clickDataEvent',JSON.stringify(id))
  }

  dumData = [];
  dumLabel;
  dummyData(){
    this.dumData = [
    {
      "label": "Loyalty Bonus",
    },
    {
      "label": "Partner Orgs"
    },
  ]

  this.dumLabel = this.dumData.filter(item => !this.Profiles.includes(item));

  }

  // showParticularPatientAppointment(){
  //   this.patientService.showParticularPatientAppointment(this.PID).subscribe(x=>{
  //     this.router.navigate(['/master/patient-appointments']);
  //   })
  // }

}

