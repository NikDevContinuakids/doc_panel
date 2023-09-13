import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { historyService } from '../common/services/history.service';


@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  forms: any[] =[];


  constructor(private histservice:historyService) { }

  ngOnInit(): void {
    this.getBranch();
    // this.forms.push([
    //   {
    //     "type": "dropdown",
    //     "name": "organization",
    //     "formControlName": "organization",
    //     //"label":"Inventory",
    //     "align": null,
    //     "value": "",
    //     "className": " col-sm-10",
    //     "options":[
    //       {
    //         "key":1600,
    //         "label":"continua hospital"
    //       },
    //       {
    //         "key":1601,
    //         "label":"organization2"
    //       },
    //       {
    //         "key":1602,
    //         "label":"organization3"
    //       },
    //       {
    //         "key":1603,
    //         "label":"organization4"
    //       }
    //     ]
    //   }
    // ])
  }
  getBranch(){
    this.histservice.getAllBranchDtl().subscribe(data=>{
      this.forms=(data['result']);
    });
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }



}
