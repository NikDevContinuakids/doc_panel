import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-showpatient-files',
  templateUrl: './showpatient-files.component.html',
  styleUrls: ['./showpatient-files.component.scss']
})

export class ShowpatientFilesComponent implements OnInit {
  public searchflds: any[] = [];
  ads: AdItem[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  PID: string;
  blob: any;
  headerName = '';
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;
  @ViewChild('closebutton') closebutton;

  constructor(
    private appointmentService: PatientAppointmentService,
    private route: ActivatedRoute,
    private adService: AdService,
  ) { }
  API_URL;
  ngOnInit() {
    this.API_URL=ApiService.API_URL
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    this.getPatientFiles(this.PID);
    this.ads = this.adService.getAds();
    ApiService.closeModal11.subscribe((data) => {
      if(data) {
        this.closePoup();
        this.getPatientFiles(this.PID);
      }
    });
    this.apiJson();
  }



  forms = [];
  apiJson(){
    this.forms = [
      {
        "key":1,
        "label": "Invoice",
        "field":"Invoice for Consult #: 213478",
        "date":"30 April 2021",
        "path":""
      },
      {
        "key":2,
        "label": "Consultation",
        "field":"Consult #: 213465",
        "date":"21 April 2021",
        "path":""
      },
      {
        "key":3,
        "label": "Invoice",
        "field":"Invoice for Consult #",
        "date":"24 April 2021",
        "path":""
      },
      {
        "key":4,
        "label": "Consultation",
        "field":"Consult #: 133787",
        "date":"16 April 2022",
        "path":""
      },
    ]
  }



  getPatientFiles(PID) {
    
    this.appointmentService.getUploadedFile(PID).subscribe(data => {
      if(data['result'].length > 0) {
        this.columnData = Object.keys(data['result'][0]);
        this.columnData.splice(0, 1);
        this.rowData = data['result'];
      }
    });
  }

  DeleteRow(ID) {
    if (confirm("Are you sure to delete this?")) {
      this.appointmentService.DeleteUploadedFile(ID).subscribe(response => {
        alert(response.msg);
        this.getPatientFiles(this.PID);
      });
    }
  }

 public DownloadFile(ID):void {
    this.appointmentService.DownloadUploadFile(ID).subscribe(response => {
      
    this.downloadbase64(response.fbstring,response.fname,response.fext);
    });
  }

  downloadbase64(base64String, fileName,fext) {
    const source = `data:application/${fext};base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.${fext}`
    link.click();
  }

  addModelHeader(headerName) {
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

}


