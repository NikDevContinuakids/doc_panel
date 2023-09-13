import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-appointment-dashboard',
  templateUrl: './doctor-appointment-dashboard.component.html',
  styleUrls: ['./doctor-appointment-dashboard.component.scss']
})

export class DoctorAppointmentDashboardComponent implements OnInit {
  ads: AdItem[] = [];
  // patientData: any[] = [];
  showSmallModel = false;
  headerName = '';
  headerName2 = '';

  @ViewChild('closebutton') closebutton;
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  showconsultId;
  routingID;

  constructor(private adService: AdService,private obj_DoctorService: DoctorService,
    private router: Router,
    private obj_patientService: PatientService,
              private doctorService: DoctorService,
              private route: ActivatedRoute) {}
  patientDetails=[]
  doctorMenuItem = [];
  id: any;
  PID: any;
  Mode: any;
  doctorIDS;
  showSpinner=false;
  dashboardId;
  patientnameForDoctor;
  ngOnInit(): void {
    
    this.showSpinner=true;
    let doctorUrl;
    doctorUrl = this.router.url;
    doctorUrl = doctorUrl.split('?');
    doctorUrl = doctorUrl[0];

    if (doctorUrl  == '/master/doctor-appointments-details') {
      this.routingID ='Patient'
      this.showconsultId = 'Patient ID';
    }
    else{
      this.routingID='Doctor Appointment'
      this.showconsultId = 'Consult ID';
    }
    
    this.route.queryParams.subscribe(params => {
      // if (params['queryParams']) {
        // let obj = JSON.parse(params['queryParams']);
        // this.id = obj['ID'];
        // this.PID = obj['PID'];
        if(params['AID'] || params['PID']){
          this.id = JSON.parse(params['AID']);
          this.PID = JSON.parse(params['PID']);
          localStorage.setItem('patientPid',JSON.stringify(this.PID));
          localStorage.setItem('appointmentId',JSON.stringify(this.id));
          
        }
       
       
        this.id = JSON.parse(localStorage.getItem('appointmentId'));

        this.PID = JSON.parse(localStorage.getItem('patientPid'));
        this.patientnameForDoctor = localStorage.getItem('patientnameForDoctor');
        // this.Mode = JSON.parse(params['Mode']);
    this.getMenuItems();

      // }
    });

    this.doctorIDS= JSON.parse(localStorage.getItem('doctorIDs'));
    // this.getAllAppointment();
    this.getMenuItems();
    
    this.dashboardId=JSON.parse(localStorage.getItem('dashboardId'))
      if(this.dashboardId){
        this.dashboardId=this.dashboardId
      }else{
        this.router.navigate(['/doctor/doctor-appointments-details/patient-profile'],{queryParams:{AID:this.id,PID:this.PID}})
        this.dashboardId=0

      }
    this.ads = this.adService.getAds();

  }
  // getAllAppointment(){
  //   this.obj_patientService.getPatientAllHistory().subscribe(response => {
  //     this.patientData = response['result'];
  //   });
  // }






  getMenuItems() {
    
    this.doctorService.getDoctorMenu(this.id).subscribe(response=> {
      debugger;
      this.patientDetails =response['result'][0]
      let today=new Date()
     let age=new Date(this.patientDetails['Age'])
     let year=today.getFullYear()-age.getFullYear()
     let month=today.getMonth()-age.getMonth()
     if (month < 0) {
      year--; // Decrement the year
      month += 12; // Add 12 months to the negative month difference
  }
     let ageMonth=year*12+month
    localStorage.setItem('ageMonth',JSON.stringify(ageMonth))
      this.showSpinner=false;
    })
      // this.doctorMenuItem = response['result'];}
      this.doctorMenuItem =
      [
        {
            "type": "button ",
            "label": "Consult Info",
            "target": "v-pills-medical-history",
            "MenuID": "v-pills-medical-history-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-profile",
            "Details": {
                "ID": 511,
                "Branch": " Indirapuram",
                "Patient": "Akhilesh",
                "Procedure": "dddddddddd",
                "Date": "2023-04-16",
                "Gender": "Male"
            }
        },
        {
            "type": "button ",
            "label": "History",
            "target": "v-pills-history",
            "MenuID": "v-pills-history-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-history",

        },
        {
            "type": "button ",
            "label": "Examination",
            "target": "v-pills-examination",
            "MenuID": "v-pills-examination-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-examination",

        },
        {
            "type": "button ",
            "label": "Assessments",
            "target": "v-pills-assessments",
            "MenuID": "v-pills-assessments-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-assessments",
        },
        {
            "type": "button ",
            "label": "Session Notes",
            "target": "v-pills-session",
            "MenuID": "v-pills-session-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/add-session-note",
        },
        {
            "type": "button ",
            "label": "Files",
            "target": "v-pills-files",
            "MenuID": "v-pills-files-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/show-patient-files",

        },
        {
            "type": "button ",
            "label": "Provisional Diagnosis",
            "target": "v-pills-diagnosis",
            "MenuID": "v-pills-diagnosis-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/add-provisional-diagnosis",

        },
        // {
        //     "type": "button ",
        //     "label": "Investigations",
        //     "target": "v-pills-investigations",
        //     "MenuID": "v-pills-investigations-tab",
        //     "path": "",
        //     "routingUrl":"/doctor/doctor-appointments-details/patient-investigation",
        // },
        {
            "type": "button ",
            "label": "Prescription",
            "target": "v-pills-prescription",
            "MenuID": "v-pills-prescription-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/prescription",

        },
        // {
        //     "type": "button ",
        //     "label": "Services",
        //     "target": "v-pills-services",
        //     "MenuID": "v-pills-services-tab",
        //     "path": "",
        //     "routingUrl":"/doctor/doctor-appointments-details/doctor-patient-service",
        // },
        {
            "type": "button ",
            "label": "Review",
            "target": "v-pills-review",
            "MenuID": "v-pills-review-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-review",
        },
        {
            "type": "button ",
            "label": "Report",
            "target": "v-pills-report",
            "MenuID": "v-pills-report-tab",
            "path": "",
            "routingUrl":"/doctor/doctor-appointments-details/patient-report",
        }
    ];
    // });
  }
  dashboardRouting(dashboardId,routingUrl){

    this.id = JSON.parse(localStorage.getItem('appointmentId'));

    this.PID = JSON.parse(localStorage.getItem('patientPid'));
this.router.navigate([routingUrl],{queryParams:{AID:this.id,PID:this.PID}})
localStorage.setItem('dashboardId',JSON.stringify(dashboardId))

  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  addModelHeader(obj) {
    
    let headerName=obj['headerName']
    this.headerName2 = headerName;
    if(this.headerName2=='ST - Oroperipheral Exam'||this.headerName2=='ST - Articulation - Speech Intelligibility'||this.headerName2=='ST - Articulation - Voice'
    ||this.headerName2=='ST - Verbal Communication'||this.headerName2=='ST - Non-verbal Communication'||this.headerName2=='OT - Hand Functions'||this.headerName2=='OT - Non-Equilibrium Co-Ordination Exam'||this.headerName2=='OT - Equilibrium Co-Ordination Exam'
    ||this.headerName2=='OT - Cognition And Perception Skills'||this.headerName2=='OT - Sensory Exam'||this.headerName2=='OT - Sensory Profile'||this.headerName2=='OT - Additional Info'||this.headerName2=='PT - Functional Abilities'
    ||this.headerName2=='PT - Functional Limitations'||this.headerName2=='PT - Postural System Alignment'||this.headerName2=='PT - Postural System Alignment'||this.headerName2=='PT - Postural System BOS'||this.headerName2=='PT - Postural System COM'
    ||this.headerName2=='PT - Anticipatory Control'||this.headerName2=='PT - Postural Counterbalance'||this.headerName2=='PT - Postural Impairments'||this.headerName2=='PT - Movement System'||this.headerName2=='PT - Movement Strategies'
    ||this.headerName2=='PT - Range & Speed of Movement'||this.headerName2=='PT - Stability & Mobility'||this.headerName2=='PT - Movement System Impairment'||this.headerName2=='PT - Regulatory System'||this.headerName2=='PT - Neurometer System'
    ||this.headerName2=='PT - Musculoskeletal System'||this.headerName2=='PT - Sensory System'||this.headerName2=='PT - Cognitive System'||this.headerName2=='Receptive Language Assessment'||this.headerName2=='Expressive Language Assessment'
   ){
      this.headerName2=''
    }else{
      this.headerName2=headerName
    }
    ApiService.historyCardData.next(obj['id']);
    this.AdBannerCom.loadComponent(headerName);
  }
}

