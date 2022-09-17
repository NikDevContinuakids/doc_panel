import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdBannerComponent } from '../common/dynamic-contents-files/ad-banner.component';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-appointment-dashboard',
  templateUrl: './doctor-appointment-dashboard.component.html',
  styleUrls: ['./doctor-appointment-dashboard.component.scss']
})

export class DoctorAppointmentDashboardComponent implements OnInit {
  ads: AdItem[] = [];
  headerName = '';
  @ViewChild('closebutton') closebutton;
  @ViewChild(AdBannerComponent) AdBannerCom: AdBannerComponent;

  constructor(private adService: AdService,
              private doctorService: DoctorService,
              private route: ActivatedRoute) {}

  doctorMenuItem = [];
  id: any;
  PID: any;
  Mode: any;

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['queryParams']) {
        let obj = JSON.parse(params['queryParams']);
        this.id = obj['ID'];
        this.PID = obj['PID'];
        this.Mode = obj['Mode'];
      }
    });

    this.getMenuItems();
    this.ads = this.adService.getAds();
  }

  getMenuItems() {
    this.doctorService.getDoctorMenu(this.PID).subscribe(response=> {
      this.doctorMenuItem = response['result'];
    });
  }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  addModelHeader(headerName) {
    this.headerName = headerName;
    this.AdBannerCom.loadComponent(headerName);
  }
}
