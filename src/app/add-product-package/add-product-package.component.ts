import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-product-package',
  templateUrl: './add-product-package.component.html',
  styleUrls: ['./add-product-package.component.scss']
})
export class AddProductPackageComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  title: string;
  submitButtonTitle: string;
  Id: string; 
  PID: any;
  constructor(    private histservice: historyService,
    private router: Router,
    private api: ApiService,
    private route: ActivatedRoute
    ) { }

  ngOnInit(): void {
    ApiService.packageEdit.subscribe((data: string) => {
      debugger;
      this.Id = data;
      this.router.navigate(
        ['.'],
        {
          relativeTo: this.route,
          queryParams: { Id: data },
          queryParamsHandling: 'merge'
        });
    });
    if (!this.Id) {
      this.getFormFields();
      this.title = 'Add Package';
      this.submitButtonTitle = 'Submit';
    } else {
      this.title = 'Edit Package';
      this.submitButtonTitle = 'Update';
      this.EditData(this.Id);
    }
  }
  // getFormFields() {
  //   this.histservice.AddServicePackageForms().subscribe(data => {
  //     this.forms.push(data['result']);
  //     // alert(JSON.stringify(data['result'])); 
  //   });
  // }

  getFormFields() {
    this.histservice.AddServicePackageForms().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result'])); 
    });
  }

  EditData(Id) {
    this.histservice.EditServicePackageForms(Id).subscribe(data=>{
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } 
    })
  }

  SubmitData(data) {
    debugger;
    if (this.Id != null && this.Id != undefined && this.Id != "") {
      data["ID"] = this.Id;
      this.histservice.submitServicePackageForms(data).subscribe(response => {
        alert(response.msg);
        ApiService.closeModal6.next('1');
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
        debugger;
        ApiService.closeModal6.next('1');
      });

    }
  }


}
