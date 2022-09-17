import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-inventory',
  templateUrl: './add-inventory.component.html',
  styleUrls: ['./add-inventory.component.scss']
})
export class AddInventoryComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  title: string;
  submitButtonTitle: string;
  ID: string; 
  PID: any;
  constructor(private histservice: historyService,   
     private route: ActivatedRoute,
     private api: ApiService,

    ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Package';
        this.submitButtonTitle = 'Update';
        // this.EditData(this.ID);
      } 
      else {
        this.getFormFields();
        this.title = 'Add Package';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  getFormFields() {
    this.histservice.AddInventoryForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    debugger;
    Object.keys(data).map(x => { if(x == " "){ delete data[x]; }});
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      this.histservice.submitInventoryForm(data).subscribe(response => {
        alert(response.msg);
        ApiService.closeModal7.next('1');
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitInventoryForm(data).subscribe(response => {
        alert(response.msg);
        debugger;
        ApiService.closeModal7.next('1');
      });

    }
  }

}
