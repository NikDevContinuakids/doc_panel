import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-deduct-inventory-quantity',
  templateUrl: './deduct-inventory-quantity.component.html',
  styleUrls: ['./deduct-inventory-quantity.component.scss']
})
export class DeductInventoryQuantityComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  constructor() { }

  ngOnInit(): void {
    this.submitButtonTitle = 'Deduct Quantity';

    this.forms.push([
      {
        "type": "row", 
        "name": "", 
        "formControlName": "", 
        "label": " ", 
        "align": "1h", 
        "value": "", 
        "className": "", 
        "childControl": [
         
          {
            "type": "text", 
            "name": "itemName", 
            "formControlName": "itemName", 
            "label": "Item Name", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
          },
          {
            "type": "dropdown", 
            "name": "batch", 
            "formControlName": "batch", 
            "label": "Batch", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
            "options":[
              {
                "key": 222,
                "label":"Btatch 1"
              },
              {
                "key": 223,
                "label":"Btatch 2"
              }
            ]
          },
          {
            "type": "text", 
            "name": "quantity", 
            "formControlName": "quantity", 
            "label": "Quantity", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "text", 
            "name": "unitType", 
            "formControlName": "unitType", 
            "label": "Unit Type", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          }
        ]
      },  
      {
        "type": "row", 
        "name": "", 
        "formControlName": "", 
        "label": "", 
        "align": "2h", 
        "value": "", 
        "className": "", 
        "childControl": [
          {
            "type": "textarea", 
            "name": "comments", 
            "formControlName": "comments", 
            "label": "Comments", 
            "align": null, 
            "value": "", 
            "className": "col-sm-12"
          }
        ]
      }
    ])
  }

}
