import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-product-package',
  templateUrl: './add-product-package.component.html',
  styleUrls: ['./add-product-package.component.scss']
})
export class AddProductPackageComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  ID: any;
  PID: any;
  constructor(    private histservice: historyService,
    ) { }

  ngOnInit(): void {
    this.submitButtonTitle = 'Save'

    this.getFormFields();
  }
  getFormFields() {
    this.histservice.AddServicePackageForms().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.histservice.submitServicePackageForms(data).subscribe(response => {
        alert(response.msg);
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitServicePackageForms(data).subscribe(response => {
        alert(response.msg);
      });

    }
  }


}
