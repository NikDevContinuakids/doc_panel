import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdItem } from '../common/dynamic-contents-files/ad-item';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];

  // showComponent = false;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute) { }
    columnData :any[] = [];
    rowData :any[] = [];
  ngOnInit(): void {

    this.getTableFields();

    // this.columnData= [
    //   {
    //     "headername":"Image"
    //   },
    //   {
    //     "headername":"Name"
    //   },
    //   {
    //     "headername":"Description"
    //   },
    //   {
    //     "headername":"Active"
    //   },
    //   {
    //     "headername":"Details"
    //   }
    // ]
  }

  getTableFields() {
    this.histservice.getServiceCategory().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  deleteOrganiationDetails(data){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.histservice.deleteServiceCategory(data).subscribe(data => {
          alert(data['msg']);
          this.getTableFields();
        });
      }
    } catch(e){}
  }

  // addCategory(){
    // this.showComponent = !this.showComponent;
      //  this.route.navigate(['/app-add-category']);
  // }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }

  changeUserStatus(ID: number){
    this.histservice.changeCategoryStatus(ID).subscribe(data => {
      alert(data['msg']);
      this.getTableFields();
    });
  }
}
