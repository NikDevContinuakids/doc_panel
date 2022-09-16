import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  id: any;
  constructor(    private histservice: historyService
    
    ) { }
    columnData :any[] = [];
    rowData :any[] = [];

  ngOnInit(): void {
    this.getFormFields();
    this.submitButtonTitle = 'Submit';


    // this.forms.push([
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "file", 
    //         "name": "fileCtrl", 
    //         "formControlName": "fileCtrl", 
    //         "label": "", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-6"
    //       }
    //     ]
    //   }, 
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "fee", 
    //         "formControlName": "fee", 
    //         "label": "Fee", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       }, 
    //       {
    //         "type": "text", 
    //         "name": "duration", 
    //         "formControlName": "duration", 
    //         "label": "Duration", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       }, 
    //       {
    //         "type": "text", 
    //         "name": "bonus", 
    //         "formControlName": "bonus", 
    //         "label": "Loyality Bonus", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       }
    //     ]
    //   }, 
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": null, 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "suitedFor", 
    //         "formControlName": "suitedFor", 
    //         "label": "Best Suited For", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-12"
    //       }
    //     ]
    //   }, 
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": null, 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "categories", 
    //         "formControlName": "categories", 
    //         "label": "Categories", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-12"
    //       }
    //     ]
    //   }, 
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": null, 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "serviceOptions", 
    //         "formControlName": "serviceOptions", 
    //         "label": "Service Options", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-12"
    //       }
    //     ]
    //   }
    // ])

    // this.forms.push([
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": " ", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "file", 
    //         "name": "fileCtrl", 
    //         "formControlName": "fileCtrl", 
    //         "label": " ", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-6"
    //       }
    //     ]
    //   },
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": " ", 
    //     "align": "2h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "fee", 
    //         "formControlName": "fee", 
    //         "label": "Fee", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       },
    //       {
    //         "type": "text", 
    //         "name": "duration", 
    //         "formControlName": "duration", 
    //         "label": "Duration", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       },
    //       {
    //         "type": "text", 
    //         "name": "bonus", 
    //         "formControlName": "bonus", 
    //         "label": "Loyality Bonus", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-4"
    //       }
    //     ]
    //   },  
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "suitedFor", 
    //         "formControlName": "suitedFor", 
    //         "label": "Best Suited For", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-6"
    //       }
    //     ]
    //   },
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "categories", 
    //         "formControlName": "categories", 
    //         "label": "Categories", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-6"
    //       }
    //     ]
    //   },
    //   {
    //     "type": "row", 
    //     "name": "", 
    //     "formControlName": "", 
    //     "label": "", 
    //     "align": "1h", 
    //     "value": "", 
    //     "className": "", 
    //     "childControl": [
    //       {
    //         "type": "text", 
    //         "name": "serviceOptions", 
    //         "formControlName": "serviceOptions", 
    //         "label": "Service Options", 
    //         "align": null, 
    //         "value": "", 
    //         "className": "col-sm-6"
    //       }
    //     ]
    //   }
    // ])
  }
  getFormFields() {
    this.histservice.AddServicesForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    this.histservice.AddServicesForm().subscribe(response => {
      alert(response.msg);
      // this.router.navigateByUrl('/organisation');
    });
  }



}
