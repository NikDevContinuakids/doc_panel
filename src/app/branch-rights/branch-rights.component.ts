import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-branch-rights',
  templateUrl: './branch-rights.component.html',
  styleUrls: ['./branch-rights.component.scss']
})
export class BranchRightsComponent implements OnInit {
  ItemsArray=[];

  constructor(private histservice:historyService) { }

  ngOnInit(): void {
    this.getBranch();
  }

  getBranch(){
    this.histservice.getAllBranchDtl().subscribe(data=>{
      this.ItemsArray = data['result'];
    });
  }

  setBranchId(branchIds){
   
    let branchId = branchIds.key;
    localStorage.setItem('branchDetails',JSON.stringify(branchIds));

    localStorage.removeItem('branchId');
    localStorage.setItem('branchId',JSON.stringify(branchId));
     let userId= JSON.parse(localStorage.getItem('userId'));
    let obj={}
    obj['userId']=userId
    obj['branchId']=branchId
    this.histservice.chooseBranch(obj).subscribe(data=>{
      // this.ItemsArray = data['result'];
    });
  }


  // let branchId = this.SelectedValue.key;
  //   let branchName = this.SelectedValue.label;
  //   localStorage.setItem('branchId',JSON.stringify(branchId));
  //   localStorage.setItem('branchName',JSON.stringify(branchName));

}
