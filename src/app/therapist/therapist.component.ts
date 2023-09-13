import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-therapist',
  templateUrl: './therapist.component.html',
  styleUrls: ['./therapist.component.scss']
})
export class TherapistComponent implements OnInit {
  showData=true;
  public forms: any[] = [];
  columnData = [];
  dropdownSettings: IDropdownSettings = {};
  therapistId;
  selectedItems :any[]=[]
  rowData = [];
  form2:FormGroup
  ID: string;
  title: string;
  submitButtonTitle: string;
  filterString= "";
  branch:any[]=[]
  @ViewChild('closebutton3') closebutton3
  constructor(private historyservice:historyService,
private doctorService: DoctorService, private obj_DoctorService: DoctorService, private route: ActivatedRoute,private toast: NgToastService,
private fb:FormBuilder,
    private router:Router) {
this.form2=this.fb.group({
  branchName: new FormControl('')
})
     }

  ngOnInit(): void {
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
    };
    this.selectedItems = [
      { key: 55, label: 'Ghaziabad' },
    ];
this.userRightsData();

  this.getTherapistDetails();
  this.getBranch();
  this.getBranchDetails();
  }
  TherapistId(id){
    this.therapistId=id
  }
  submitBranch(data){
    
    let dropdownBranchKey = data.branchName.map(x => {
      return x.key

    })
    
    let dropdownBranchLabel = data.branchName.map(x => {
      return x.label

    })
    let branchkey=dropdownBranchKey.join(",")
    let input = {
     
     'Tid':this.therapistId,
      'branch': branchkey,
      

    }
    this.historyservice.SubmitTherapistsBranch(input).subscribe(response => {
      if (response.hasOwnProperty('msg')) {
        this.toast.success({ detail: "Success", summary: response['msg'], duration: ApiService.PopupTimeout });
this.closePoup3()
this.getTherapistDetails();

      } else if (response.hasOwnProperty('err')) {
        this.toast.error({ detail: "Error Message", summary: response['err'], duration: ApiService.PopupTimeout });
      }
    });
  }
rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    
    let obj = {};
    obj['pageUrl'] ="therapist";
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
 getTherapistDetails(){
  this.historyservice.getTherapists().subscribe(data => {
    this.columnData = Object.keys(data['result'][0]);
    // this.columnData.splice(0,1);
    this.rowData = data['result'];
  });

 }
  getBranch(){
    this.historyservice.getAllBranchDtl().subscribe(data=>{
      this.branch = data['result'];
    });
  }
  getBranchDetails(){
    
    this.historyservice.getTherapistsBranch(this.therapistId).subscribe(data=>{
     this.selectedItems = data['result'];
    });
  }

 deleteTherapist(therapistId: any){
  try {
    if(confirm("Are you sure to delete this?")) {
      this.historyservice.deleteTherapists(therapistId).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        this.getTherapistDetails();
      });
    }
  } catch(e){}
}
  closePoup3() {
    if (this.closebutton3) {
      this.closebutton3.nativeElement.click();
    }
  }



}
