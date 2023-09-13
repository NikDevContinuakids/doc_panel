import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-package',
  templateUrl: './add-package.component.html',
  styleUrls: ['./add-package.component.scss']
})

export class AddPackageComponent implements OnInit {
  public forms: any[] = [];
  public forms3: any[] = [];
  public form: FormGroup;
  title: string;
  submitButtonTitle: string;
  ID: string;
  PID: string;
  myFiles: any[] = [];
  formData = new FormData();
  id: any;
  public forms2: any[] = [];
  pid: any;
  inputValue: number;
  totalVal: number;
  taxDiscount2 = 0;
  // packagePrice=2000;
  totalPayable;
  PackagePrice2: any;
  PackageName2: any;
  Validity;
  submitted = false
  prepaidBalance
  constructor(
    private histservice: historyService,
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.PackageName2 = JSON.parse(localStorage.getItem('PackageName2'));
    this.PackagePrice2 = JSON.parse(localStorage.getItem('PackagePrice2'));
    this.Validity = JSON.parse(localStorage.getItem('Validity'));
    this.form = this.fb.group({
      packageName: new FormControl('', Validators.required),
      date: new FormControl((new Date()).toISOString().substring(0, 10), Validators.required),
      packagePrice: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      taxDiscount2: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      cgst: new FormControl(0),
      sgst: new FormControl(0),
      total2: new FormControl(''),
      discountPercent: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      discount: new FormControl(''),
      discountReason: new FormControl(''),
      totalPayable: new FormControl(''),
      amountPaid: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      dueBalance: new FormControl(''),
      cash: new FormControl('0', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // cashCheckbox: new FormControl(''),
      card: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // cardCheckbox:  new FormControl(''),
      cheque: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // chequeCheckbox: new FormControl(''),
      online: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // onlineCheckbox:  new FormControl(''),
      upi: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // upiCheckbox:  new FormControl(''),
      prepaid: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // prepaidCheckbox:  new FormControl(''),
      bankName: new FormControl(''),
      cardType: new FormControl(''),
      lastDigits: new FormControl(''),
      comments: new FormControl(''),
      cashCheckbox: new FormControl(''),
      cardCheckbox: new FormControl(''),
      chequeCheckbox: new FormControl(''),
      OnlineCheckbox: new FormControl(''),
      upiCheckbox: new FormControl(''),
      prepaidCheckbox: new FormControl(''),
    });
    this.setData();
  }

  ngOnInit() {


    // this.setData();
    this.getBranch();
    this.getDropdown();
    this.pid = JSON.parse(localStorage.getItem('pid'));

    this.route.queryParams.subscribe(params => {
      this.ID = params['Id'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Package';
        this.submitButtonTitle = 'Update';
        // this.EditData(this.ID);
      }
      else {
        // this.getFormFields();
        this.title = 'Add Package';
        this.submitButtonTitle = 'Submit';
      }
    })
    this.getPrepaiad()

  }
  getPrepaiad() {

    let obj = {}
    obj['PID'] = this.pid
    this.histservice.getPrepaidbalance(obj).subscribe(response => {
      this.prepaidBalance = response['result'][0].Prepaid
    })
  }
  setData() {

    this.form.patchValue({
      packageName: this.PackageName2,
      packagePrice: this.PackagePrice2,
      taxDiscount2: 0,
      total2: this.PackagePrice2,
      tax2: '',
      invoiceTotal2: '',
      discountPercent: 0,
      discount: 0,
      totalPayable: this.PackagePrice2,
      amountPaid: this.PackagePrice2,
      dueBalance: 0
    })
  }


  getDropdown() {
    this.histservice.getDropdownForInvoice().subscribe(data => {
      this.forms3.push(data['result']);
    });
  }

  getBranch() {

    this.histservice.getAllBranchDtl().subscribe(data => {
      this.forms2 = (data['result']);

    });
  }


  change(event) {

    this.inputValue = parseFloat(event.target.value);
    let taxDiscount2 = parseFloat(this.form.get('taxDiscount2').value)
    let taxDiscount = this.inputValue * taxDiscount2 / 100;
    this.totalVal = this.inputValue + taxDiscount
    let discountPercent = parseFloat(this.form.get('discountPercent').value)
    let discount = this.totalVal * discountPercent / 100
    this.totalPayable = this.totalVal - discount
    let dueBalance = this.totalPayable - parseFloat(this.form.get('amountPaid').value);
    this.form.patchValue({
      total2: this.totalVal,
      totalPayable: this.totalPayable,
      discount: discount,
      dueBalance: 0,
      amountPaid:this.totalPayable
    });
  }

  change2(event) {

    let packagePrice = parseFloat(this.form.get('packagePrice').value)
    this.inputValue = parseFloat(event.target.value);
    this.taxDiscount2 = packagePrice * this.inputValue / 100;
    this.totalVal = packagePrice + this.taxDiscount2;
    let discountPercent = parseFloat(this.form.get('discountPercent').value)
    let discount = this.totalVal * discountPercent / 100
    this.totalPayable = this.totalVal - discount;
    let dueBalance = this.totalPayable - parseFloat(this.form.get('amountPaid').value);
    this.form.patchValue({
      total2: this.totalVal,
      totalPayable: this.totalPayable,
      dueBalance: 0,
      discount: discount,
      amountPaid:this.totalPayable

    });
  }
  changesgst(event){

    let packagePrice = parseFloat(this.form.get('packagePrice').value)
    this.inputValue = parseFloat(event.target.value);
    this.taxDiscount2 = packagePrice * this.inputValue / 100;
    this.totalVal = packagePrice + this.taxDiscount2;
    let discountPercent = parseFloat(this.form.get('discountPercent').value)
    let discount = this.totalVal * discountPercent / 100
    this.totalPayable = this.totalVal - parseFloat(this.form.get('discount').value);
    let dueBalance = this.totalPayable - parseFloat(this.form.get('amountPaid').value);

    let cgst = parseFloat(this.form.controls['cgst'].value)
    let sgst = parseFloat(this.form.controls['sgst'].value)

    let cgst_sgst = cgst + sgst + packagePrice;

    this.form.patchValue({
      total2: cgst_sgst,
      totalPayable: cgst_sgst,

      discount: discount,
      amountPaid: cgst_sgst,
      dueBalance: 0,

    });
  }
  changecgst(event){
    let packagePrice = parseFloat(this.form.get('packagePrice').value)
    this.inputValue = parseFloat(event.target.value);
    this.taxDiscount2 = packagePrice * this.inputValue / 100;
    this.totalVal = packagePrice + this.taxDiscount2;
    let discountPercent = parseFloat(this.form.get('discountPercent').value)
    let discount = this.totalVal * discountPercent / 100
    this.totalPayable = this.totalVal - parseFloat(this.form.get('discount').value);
    let dueBalance = this.totalPayable - parseFloat(this.form.get('amountPaid').value);

    let cgst = parseFloat(this.form.controls['cgst'].value)
    let sgst = parseFloat(this.form.controls['sgst'].value)

    let cgst_sgst = cgst + sgst + packagePrice;

    this.form.patchValue({
      total2: cgst_sgst,
      totalPayable: cgst_sgst,

      discount: discount,
      amountPaid: cgst_sgst,
      dueBalance: 0,


    });
  }
  change3(event) {
    // this.inputValue = parseFloat(event.target.value);
    let packagePrice = parseFloat(this.form.get('packagePrice').value)
    let taxDiscount2 = parseFloat(this.form.get('taxDiscount2').value)
    this.totalVal = packagePrice * taxDiscount2 / 100;
    this.form.patchValue({
      total2: this.totalVal,


    });
  }

  change4(event) {
    this.inputValue = parseFloat(event.target.value);
    let totalVal = parseFloat(this.form.get('total2').value)
    let discount = totalVal / 100 * this.inputValue;
    this.totalPayable = totalVal - discount;
    let dueBalance = this.totalPayable - parseFloat(this.form.get('amountPaid').value);
    this.form.patchValue({
      discount: discount,
      totalPayable: this.totalPayable,
      dueBalance: 0,
      amountPaid:this.totalPayable


    });
  }

  change5(event) {

    this.inputValue = parseFloat(event.target.value);
    let totalVal = parseFloat(this.form.get('total2').value)
    let discountPercent = this.inputValue * 100 / totalVal;
    let totalPayable = totalVal - this.inputValue;
    let dueBalance = totalPayable - parseFloat(this.form.get('amountPaid').value);
    // let dueBalance = totalPayable - parseFloat(this.form.get('totalPayable').value);

    this.form.patchValue({
      discountPercent: discountPercent = Math.round(discountPercent),
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      dueBalance: 0
    });
  }

  change6(event) {
    this.inputValue = parseFloat(event.target.value);
  }

  change7(event) {
    this.inputValue = parseFloat(event.target.value);
    let totalPayable = parseFloat(this.form.get('totalPayable').value)
    let dueBalance = totalPayable - this.inputValue;
    this.form.patchValue({
      dueBalance: dueBalance,
    });
  }

  change8(event) {
    this.inputValue = parseFloat(event.target.value);
  }
  paymentCss = '';
  change9(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        card: 0,
        cheque: 0,
        online: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  // cashCheckClick(event: any){
  //   const checkboxValue = event.target.checked;
  // if (checkboxValue == true) {
  // const sourceValue = this.form.get('amountPaid').value;
  // this.form.patchValue({
  //   cash: sourceValue,
  // });
  // }else{
  //   this.form.patchValue({
  //     cash: 0,
  //   });
  // }
  // }
  cashCheckClick(event: any) {
    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      this.form.patchValue({
        cash: sourceValue,
        cardCheckbox: false,
        chequeCheckbox: false,
        OnlineCheckbox: false,
        upiCheckbox: false,
        prepaidCheckbox: false,
        upi: 0,
        cheque: 0,
        online: 0,
        card: 0,
        prepaid: 0,
      });
    } else {
      this.form.patchValue({
        cash: 0,
        upi: 0,
        cheque: 0,
        online: 0,
        card: 0,
        prepaid: 0,
      });
    }
  }
  cardCheckClick(event: any) {


    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      // this.isChecked = !this.isChecked;
      // this.isChecked = false;
      this.form.patchValue({
        card: sourceValue,
        cashCheckbox: false,
        chequeCheckbox: false,
        OnlineCheckbox: false,
        upiCheckbox: false,
        prepaidCheckbox: false,
        upi: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    } else {
      // this.isChecked = !this.isChecked;
      this.form.patchValue({
        card: 0,
        upi: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    }
  }
  ChequeCheckClick(event: any) {

    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      // this.isChecked = false;

      this.form.patchValue({
        cheque: sourceValue,
        cashCheckbox: false,
        cardCheckbox: false,
        OnlineCheckbox: false,
        upiCheckbox: false,
        prepaidCheckbox: false,
        upi: 0,
        card: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    } else {
      this.form.patchValue({
        cheque: 0,
        upi: 0,
        card: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    }
  }
  OnlineCheckClick(event: any) {
    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      this.form.patchValue({
        online: sourceValue,
        cashCheckbox: false,
        cardCheckbox: false,
        chequeCheckbox: false,
        upiCheckbox: false,
        prepaidCheckbox: false,
        upi: 0,
        card: 0,
        cheque: 0,
        cash: 0,
        prepaid: 0,
      });
    } else {
      this.form.patchValue({
        online: 0,
        upi: 0,
        card: 0,
        cheque: 0,
        cash: 0,
        prepaid: 0,
      });
    }
  }
  upiCheckClick(event: any) {

    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      this.form.patchValue({
        upi: sourceValue,
        cashCheckbox: false,
        cardCheckbox: false,
        chequeCheckbox: false,
        OnlineCheckbox: false,
        prepaidCheckbox: false,
        card: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    } else {
      this.form.patchValue({
        upi: 0,
        card: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    }
  }
  prepaidCheckClick(event: any) {
    const checkboxValue = event.target.checked;
    if (checkboxValue == true) {
      const sourceValue = this.form.get('amountPaid').value;
      this.form.patchValue({
        prepaid: sourceValue,
        cashCheckbox: false,
        cardCheckbox: false,
        chequeCheckbox: false,
        OnlineCheckbox: false,
        upiCheckbox: false,
        upi: 0,
        card: 0,
        cheque: 0,
        online: 0,
        cash: 0,


      });
    } else {
      this.form.patchValue({
        upi: 0,
        card: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,

      });
    }
  }
  change10(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        cash: 0,
        cheque: 0,
        online: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change11(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        cash: 0,
        card: 0,
        online: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change12(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        cash: 0,
        card: 0,
        cheque: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change13(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        cash: 0,
        card: 0,
        cheque: 0,
        online: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change14(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        cash: 0,
        card: 0,
        cheque: 0,
        online: 0,
        upi: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }






  isButtonDisabled = false;
  SubmitData(data) {
    this.isButtonDisabled = true;

    // Perform your asynchronous operation, such as an HTTP request
    // ...

    this.submitted = true;
    if (this.form.valid) {
      let cashVal = this.form.get('cash').value;
      let cardVal = this.form.get('card').value;
      let chequeVal = this.form.get('cheque').value;
      let onlineVal = this.form.get('online').value;
      let upiVal = this.form.get('upi').value;
      let prepaidVal = this.form.get('prepaid').value;
      let amountPaidVal = this.form.get('amountPaid').value;
      let totaltexVal = parseFloat(cashVal) + parseFloat(cardVal) + parseFloat(chequeVal) + parseFloat(onlineVal) + parseFloat(upiVal) + parseFloat(prepaidVal);
      let totalamountPaid = parseFloat(amountPaidVal);
      if (totalamountPaid == totaltexVal) {
        let input = {
          'packageName': data.packageName,
          'date': data.date,
          'packagePrice': data.packagePrice,
          'taxDiscount2': data.taxDiscount2,
          'total2': data.total2,
          'discountPercent': data.discountPercent,
          'discount': data.discount,
          'cgst': data.cgst,
          'sgst': data.sgst,
          'discountReason': data.discountReason,
          'totalPayable': data.totalPayable,
          'amountPaid': data.amountPaid,
          'dueBalance': data.dueBalance,
          'cash': data.cash,
          'card': data.card,
          'cheque': data.cheque,
          'online': data.online,
          'upi': data.upi,
          'prepaid': data.prepaid,
          'bankName': data.bankName,
          'cardType': data.cardType,
          'lastDigits': data.lastDigits,
          'comments': data.comments,
          'packageId': this.ID,
          'Validity': this.Validity,
          'PID': this.pid
        }
        if (data.prepaid <= this.prepaidBalance) {
        this.histservice.submitPackageForPatient(input).subscribe(response => {
          if (response.msg) {
            this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
            this.router.navigate(['/patient/show-patient-profile'], { queryParams: { PID: this.pid } })
          } else {
            this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
          }
        });
      }else {
        this.toast.error({ detail: "Error Message", summary: "Prepaid balance not available", duration: ApiService.PopupTimeout });

      }
      }
      else if (totalamountPaid > totaltexVal) {
        this.toast.error({ detail: "rreor", summary: 'Total amount is less than amount paid', duration: ApiService.PopupTimeout });
      }
      else {
        this.toast.error({ detail: "error", summary: 'Total amount is greater than amount paid', duration: ApiService.PopupTimeout });
      }
    }

    // After the operation completes or after a certain period of time,
    // re-enable the button
    setTimeout(() => {
      this.isButtonDisabled = false;
    }, 15000); // Enable the button after 2 seconds






  }
}
