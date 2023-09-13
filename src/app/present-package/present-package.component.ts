import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { historyService } from '../common/services/history.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';

@Component({
  selector: 'app-present-package',
  templateUrl: './present-package.component.html',
  styleUrls: ['./present-package.component.scss'],
})
export class PresentPackageComponent implements OnInit {
  form: any[] = [];
  PID: any;

  constructor(
    private histService: historyService,
    private route: ActivatedRoute,
    private patientService: PatientregistrationService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.PID = params['PID'];
    });
    localStorage.setItem('pid', JSON.stringify(this.PID));

    this.getDetails();
    //   this.form=[
    //     {
    //       'packageName':'ABA 2 Hours',
    //       'packageType':'Monthly Therapy',
    //       'price':2000,
    //     },
    //     {
    //       'packageName':'ABA 1.5 Hours',
    //       'packageType':'Monthly Therapy',
    //       'price':18700,
    //     },
    //     {
    //       'packageName':'ABA 1 Hour',
    //       'packageType':'Monthly Therapy',
    //       'price':13200,
    //     },
    //     {
    //       'packageName':'ABA 3 Hours',
    //       'packageType':'Monthly Therapy',
    //       'price':33000,
    //     },
    //     {
    //       'packageName':'ABA 4 Hours',
    //       'packageType':'Monthly Therapy',
    //       'price':44000,
    //     },
    // ]
  }

  getPackageDetails(Id) {
    
    let packagename=this.form[Id].name
    let packageprice=this.form[Id].price
    let Validity=this.form[Id].Validity
    let type=this.form[Id].type
localStorage.setItem('PackageName2',JSON.stringify(packagename))
localStorage.setItem('PackagePrice2',JSON.stringify(packageprice))
localStorage.setItem('Validity',JSON.stringify(Validity))
    //  need to add api to get auto fill  value for add package field.From this api need to post value to localstorage and get value from local storage in add package page
  }
  getDetails() {
    
    this.histService.getServicePackage().subscribe((response) => {
      this.form = response['result'];
    });
  }
}
