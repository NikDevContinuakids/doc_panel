import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-package-usage',
  templateUrl: './package-usage.component.html',
  styleUrls: ['./package-usage.component.scss']
})
export class PackageUsageComponent implements OnInit {
  packageData: any[] = [];
  PID;
  packageId;
  packageName;
  UsedSessions;
  TotalSessions;
  constructor( private histService: historyService,private route:ActivatedRoute) { }

  ngOnInit(): void {
    
    this.PID=localStorage.getItem('routingPID');
    this.route.queryParams.subscribe(params=>{
      this.packageId=params['packageId']
    })
    this.packageDetails()
  }
  packageDetails(){
    
    let obj={}
    obj['packageId']=this.packageId
    this.histService.getpackageAlldetailedview(obj).subscribe((response) => {
      this.packageData = response['result'][0].data;
      this.packageName=response['result'][0].PackageName
      this.UsedSessions=response['result'][0].UsedSessions
      this.TotalSessions=response['result'][0].TotalSessions
    
      
    });
  }

}
