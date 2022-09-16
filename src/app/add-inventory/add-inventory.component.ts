import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-inventory',
  templateUrl: './add-inventory.component.html',
  styleUrls: ['./add-inventory.component.scss']
})
export class AddInventoryComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  constructor() { }

  ngOnInit(): void {
    this.submitButtonTitle = 'Save';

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
            "type": "dropdown", 
            "name": "medicine", 
            "formControlName": "medicine", 
            "label": "Medicine", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
            "options":[
              {
                "key":1500,
                "label":"medicine1"
              },
              {
                "key":1501,
                "label":"medicine2"
              }
            ]
          },
          {
            "type": "text", 
            "name": "itemName", 
            "formControlName": "itemName", 
            "label": "Item Name", 
            "align": null, 
            "value": "", 
            "className": "col-sm-6"
          },
          {
            "type": "textarea", 
            "name": "unitType", 
            "formControlName": "unitType", 
            "label": "UnitType", 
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
        "label": " ", 
        "align": "2h", 
        "value": "", 
        "className": "", 
        "childControl": [
         
          {
            "type": "text", 
            "name": "price", 
            "formControlName": "price", 
            "label": "Price", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
          },
          {
            "type": "text", 
            "name": "tax", 
            "formControlName": "tax", 
            "label": "Tax", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "text", 
            "name": "mrp", 
            "formControlName": "mrp", 
            "label": "MRP(Per Unit)", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "text", 
            "name": "quantity", 
            "formControlName": "quantity", 
            "label": "Quantity", 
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
        "align": "1h", 
        "value": "", 
        "className": "", 
        "childControl": [
          {
            "type": "textarea", 
            "name": "batch", 
            "formControlName": "batch", 
            "label": "Batch", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "textarea", 
            "name": "manufacturer", 
            "formControlName": "manufacturer", 
            "label": "Manufacturer", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "dropdown", 
            "name": "expiryMonth", 
            "formControlName": "expiryMonth", 
            "label": "Expiry Month", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
            "options":[
              {
                "key":1,
                "label":"January"
              },
              {
                "key":2,
                "label":"February"
              },
              {
                "key":3,
                "label":"March"
              },
              {
                "key":4,
                "label":"April"
              },
              {
                "key":5,
                "label":"May"
              },
              {
                "key":6,
                "label":"June"
              },
              {
                "key":7,
                "label":"July"
              },
              {
                "key":8,
                "label":"August"
              },
              {
                "key":9,
                "label":"September"
              },
              {
                "key":10,
                "label":"October"
              },
              {
                "key":11,
                "label":"November"
              },
              {
                "key":12,
                "label":"December"
              }
            ]
          },
          {
            "type": "dropdown", 
            "name": "expiryYear", 
            "formControlName": "expiryYear", 
            "label": "Expiry Year", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3",
            "options":[
              {
                "key":21,
                "label":2022
              },
              {
                "key":22,
                "label":2023
              },
              {
                "key":23,
                "label":2024
              },
              {
                "key":24,
                "label":2025
              },
              {
                "key":25,
                "label":2026
              },
              {
                "key":26,
                "label":2027
              },
              {
                "key":7,
                "label":2028
              },
              {
                "key":28,
                "label":2029
              },
              {
                "key":29,
                "label":2030
              },
              {
                "key":30,
                "label":2031
              },
              {
                "key":31,
                "label":2032
              },
              {
                "key":32,
                "label":2033
              }
            ]
          }
        ]
      },
     
    ])
  }

}
