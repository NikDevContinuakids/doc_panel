import { Component, EventEmitter, OnInit, Output } from '@angular/core';


@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  forms: any[] =[];


  constructor() { }

  ngOnInit(): void {

    this.forms.push([
      {
        "type": "dropdown", 
        "name": "organization", 
        "formControlName": "organization",  
        "label":"Inventory",
        "align": null, 
        "value": "", 
        "className": " col-sm-10",
        "options":[
          {
            "key":1600,
            "label":"continua hospital"
          },
          {
            "key":1601,
            "label":"organization2"
          },
          {
            "key":1602,
            "label":"organization3"
          },
          {
            "key":1603,
            "label":"organization4"
          }
        ]
      }
    ])
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }

 

}
