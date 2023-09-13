import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-policy-details',
  templateUrl: './policy-details.component.html',
  styleUrls: ['./policy-details.component.scss']
})
export class PolicyDetailsComponent implements OnInit {
  @ViewChild('closebutton') closebutton;
  columnData :any[] = [];
  rowData :any[] = [];
  policyId;
  constructor( private obj_DoctorService: DoctorService,private userRightsService:UserRigthsService,private router:Router) { }

  ngOnInit(): void {
    this.userRightsData();
    this.getDetails()
  }
  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    // let pageUrl;
    // pageUrl = this.router.url.split('/');
    // pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] = "policy-details";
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
  policyEdit(data){
this.policyId=data
this.router.navigate(['/admin/admin-details/user-right'],{queryParams:{ID:data}})
  }
  getDetails(){
    this.userRightsService.getAllPolicy().subscribe(response=>{
      
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = response['result'];
    })
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
      // this.getPolicyDetails();
    }
  }

}
