import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-product-about',
  templateUrl: './product-about.component.html',
  styleUrls: ['./product-about.component.scss']
})
export class ProductAboutComponent implements OnInit {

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
            "type": "file", 
            "name": "fileCtrl", 
            "formControlName": "fileCtrl", 
            "label": " ", 
            "align": null, 
            "value": "", 
            "className": "col-sm-5"
          },
          {
            "type": "textarea", 
            "name": "itemName", 
            "formControlName": "itemName", 
            "label": "Item Name", 
            "align": null, 
            "value": "", 
            "className": "col-sm-7"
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
            "type": "dropdown", 
            "name": "itemType", 
            "formControlName": "itemType", 
            "label": "Item Type", 
            "align": null, 
            "value": "", 
            "className": "col-sm-2",
            "options":[
              {
                "key":"199",
                "label":"Item1"
              },
              {
                "key":"200",
                "label":"Item2"
              },
              {
                "key":"201",
                "label":"Item3"
              }
            ]
          },
          {
            "type": "textarea", 
            "name": "bonus", 
            "formControlName": "bonus", 
            "label": "Loyality Bonus", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "textarea", 
            "name": "description", 
            "formControlName": "description", 
            "label": "Description", 
            "align": null, 
            "value": "", 
            "className": "col-sm-7"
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
            "name": "manufacturer", 
            "formControlName": "manufacturer", 
            "label": "Manufacturer", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "textarea", 
            "name": "suitedFor", 
            "formControlName": "suitedFor", 
            "label": "Best Suited For", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "textarea", 
            "name": "recommendation", 
            "formControlName": "recommendation", 
            "label": "Recommendation", 
            "align": null, 
            "value": "", 
            "className": "col-sm-3"
          },
          {
            "type": "textarea", 
            "name": "ingredients", 
            "formControlName": "ingredients", 
            "label": "Ingredients", 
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
            "name": "categories", 
            "formControlName": "categories", 
            "label": "Categories", 
            "align": null, 
            "value": "", 
            "className": "col-sm-12"
          }
        ]
      }
    ])
  }

}
