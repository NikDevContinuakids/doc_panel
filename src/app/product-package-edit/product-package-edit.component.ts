import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-package-edit',
  templateUrl: './product-package-edit.component.html',
  styleUrls: ['./product-package-edit.component.scss']
})
export class ProductPackageEditComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  title: string;
  ID: any;
  PID: any;

  constructor(  private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Package';
        this.submitButtonTitle = 'Update';
        // this.EditData(this.ID);
      }
      else {
        // this.getFormFields();
        // this.title = 'Add Credit';
        this.submitButtonTitle = 'Submit';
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
            "type": "textarea", 
            "name": "packageName", 
            "formControlName": "packageName", 
            "label": "Package Name", 
            "align": null, 
            "value": "", 
            "className": "col-sm-12"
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
            "name": "packagePrice", 
            "formControlName": "packagePrice", 
            "label": "Package Price", 
            "align": null, 
            "value": "", 
            "className": "col-sm-4",
          },
          {
            "type": "text", 
            "name": "tax", 
            "formControlName": "tax", 
            "label": "Tax(%)", 
            "align": null, 
            "value": "", 
            "className": "col-sm-4"
          },
          {
            "type": "text", 
            "name": "discount", 
            "formControlName": "discount", 
            "label": "Discount(%)", 
            "align": null, 
            "value": "", 
            "className": "col-sm-4"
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
            "name": "description", 
            "formControlName": "description", 
            "label": "Description", 
            "align": null, 
            "value": "", 
            "className": "col-sm-6"
          },
          {
            "type": "dropdown", 
            "name": "status", 
            "formControlName": "status", 
            "label": "Status", 
            "align": null, 
            "value": "", 
            "className": "col-sm-6",
            "options":[
              {
                "key":206,
                "label":"Active"
              },
              {
                "key":207,
                "label":"In Active"
              }
            ]
          }
        ]
      }
    ])
  }
  })
  }


}
