import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { IDropdownSettings } from 'ng-multiselect-dropdown';

@Component({
  selector: 'app-add-product-package',
  templateUrl: './add-product-package.component.html',
  styleUrls: ['./add-product-package.component.scss']
})
export class AddProductPackageComponent implements OnInit {
  public forms: any[] = [];
  public forms3: any[] = [];
  public forms4: any[] = [];
  dropdownSettings: IDropdownSettings = {};
  public form: FormGroup;
  title: string;
  submitButtonTitle: string;
  Id: string;
  PID: any;
  formData = new FormData();
  packageName: any;
  serviceName: any;
  branchName: any;
  price: any;
  sessions: any;
  totalCost: any;
  packagePrice: any;
  tax: any;
  total: any;
  status: any;
  submitted = false;
  package1;
  validity;
  constructor(private histservice: historyService,
    private router: Router,
    private api: ApiService,
    private toast: NgToastService,
    private route: ActivatedRoute,
    private fb: FormBuilder

  ) {
    this.form = this.fb.group({
      packageName: new FormControl('', Validators.required),
      serviceName: new FormControl(''),
      branchName: new FormControl(''),
      validity: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      price: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      sessions: new FormControl('', [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      totalCost: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      packagePrice: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      tax: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      total: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      status: new FormControl('', Validators.required),
      // medicineDetails: this.fb.array([]) ,

    });

    // this.setData();
  }

  ngOnInit(): void {
    
    this.ServiceNames();
    this.getBranch()
    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
    };
    // this.setData();
    ApiService.packageEdit.subscribe((data: string) => {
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
      // this.getFormFields();
      this.title = 'Add Package';
      this.submitButtonTitle = 'Submit';
    } else {
      
      this.title = 'Edit Package';
      this.submitButtonTitle = 'Update';
      this.setData(this.Id);
    }
  }
  setData(Id) {
    
    this.histservice.EditServicePackageForms(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
        let packagename = data['result']['0']['childControl'][1].value
        let serviceName = data['result']['1']['childControl'][0].value
        let price = data['result']['1']['childControl'][2].value
        let sessions = data['result']['1']['childControl'][3].value
        let totalCost = data['result']['1']['childControl'][4].value
        let packagePrice = data['result']['2']['childControl'][0].value
        let tax = data['result']['2']['childControl'][1].value
        let total = data['result']['2']['childControl'][2].value
        let status = data['result']['3']['childControl'][1].value
        let validity = data['result']['1']['childControl'][5].value

        this.form.patchValue({
          packageName: packagename,
          // serviceName:serviceName,
          price: price,
          sessions: sessions,
          totalCost: totalCost,
          packagePrice: packagePrice,
          tax: tax,
          total: total,
          status: status,
          validity: validity,
        })
      }
    })
    // this.packageName=this.package1;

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
    });
  }
  ServiceNames() {
    this.histservice.ServiceNames().subscribe(data => {
      this.forms3 = (data['result']);
    });
  }
  getBranch() {
    
    this.histservice.getAllBranchDtl().subscribe(data => {
      this.forms4 = (data['result']);

    });
  }

  // EditData(Id) {
  //   this.histservice.EditServicePackageForms(Id).subscribe(data=>{
  //     if (data.hasOwnProperty('result')) {
  //       this.forms = [];
  //       this.forms.push(data['result']);
  //     }
  //   })
  // }
  isButtonDisabled=false;

  onSubmit(data) {
    
    let dropdownKey = data.serviceName.map(x => {
      return x.key

    })
    let dropdownLabel = data.serviceName.map(x => {
      return x.label

    })

    let dropdownBranchKey = data.branchName.map(x => {
      return x.key

    })
    let dropdownBranchLabel = data.branchName.map(x => {
      return x.label

    })


    this.submitted = true;
    if (this.form.valid) {
      this.isButtonDisabled = true;

      let input = {
        'packageName': data.packageName,
        'serviceId': dropdownKey,
        'serviceName': dropdownLabel,
        'branchId': dropdownBranchKey,
        'branchName': dropdownBranchLabel,
        'month': data.validity,
        'price': data.price,
        'sessions': data.sessions,
        'totalCost': data.totalCost,
        'packagePrice': data.packagePrice,
        'tax': data.tax,
        'total': data.total,
        'status': data.status,
        'ID': ''

      }
      // input['ID']=this.Id
      // this.formData.append('data', JSON.stringify(input));

      if (this.Id != null && this.Id != undefined && this.Id != "") {
        input["ID"] = this.Id;
        this.histservice.submitServicePackageForms(input).subscribe(response => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({ detail: "Success", summary: response['msg'], duration: ApiService.PopupTimeout });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({ detail: "Error Message", summary: response['err'], duration: ApiService.PopupTimeout });
          }
          ApiService.closeModal6.next('1');
        });
      }
      else {
        // if (this.PID != null && this.PID != undefined && this.PID != "") {
        //   data["PID"] = this.PID;
        // }
        // else {
        //   data["PID"] = "1";
        // }
        this.histservice.submitServicePackageForms(input).subscribe(response => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({ detail: "Success", summary: response['msg'], duration: ApiService.PopupTimeout });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({ detail: "Error Message", summary: response['err'], duration: ApiService.PopupTimeout });
          }
          ApiService.closeModal6.next('1');
        });

      }
      setTimeout(() => {
        this.isButtonDisabled = false;
      }, 2000); // Enable the button after 2 seconds
    }

  }

  // SubmitData(data) {

  // if (this.Id != null && this.Id != undefined && this.Id != "") {
  //   data["ID"] = this.Id;
  //   this.histservice.submitServicePackageForms(data).subscribe(response => {
  //     if(response.hasOwnProperty('msg')){
  //       this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //     } else if(response.hasOwnProperty('err')){
  //       this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //     }
  //             ApiService.closeModal6.next('1');
  //   });
  // }
  // else {
  // if (this.PID != null && this.PID != undefined && this.PID != "") {
  //   data["PID"] = this.PID;
  // }
  // else {
  //   data["PID"] = "1";
  // }
  // this.histservice.submitServicePackageForms(data).subscribe(response => {
  //   if(response.hasOwnProperty('msg')){
  //     this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //   } else if(response.hasOwnProperty('err')){
  //     this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //   }
  //           ApiService.closeModal6.next('1');
  // });

  // }
  // }


}
