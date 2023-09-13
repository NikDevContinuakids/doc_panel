import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from '@angular/forms'
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-invoice',
  templateUrl: './add-invoice.component.html',
  styleUrls: ['./add-invoice.component.scss']
})
export class AddInvoiceComponent implements OnInit {
  public form: FormGroup;
  public medicineDetailsForm: FormGroup;
  public forms: any[] = [];
  public forms3: any[] = [];
  showInvoice = false;
  submitButtonTitle: string;
  PID: any;
  ID: any;
  SelectItem = false;
  SelectItem2 = true;
  Medicine = 'medicine';
  inputValue: number;
  temp: number;
  submitted = false;
  isChecked: boolean = true;
  // public forms3: any;
  constructor(private fb: FormBuilder, private histservice: historyService, private router: Router,
    private toast: NgToastService, private route: ActivatedRoute) {
    this.form = this.fb.group({
      selectedItem: new FormControl('other'),
      // other: new FormControl(''),
      // name: new FormControl(''),
      branch: new FormControl(''),
      date: new FormControl((new Date()).toISOString().substring(0, 10), Validators.required),

      // invoiceTotal:new FormControl(''),
      // fees: new FormControl(''),
      // taxDiscount2: new FormControl(''),
      // tax2:new FormControl(''),
      // total2: new FormControl(''),
      invoiceTotal2: new FormControl(0, [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      cgst: new FormControl('', Validators.pattern('[0-9]{1,10}')),
      sgst: new FormControl('', Validators.pattern('[0-9]{1,10}')),
      discountPercent: new FormControl(0, [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      discount: new FormControl(0),
      discountReason: new FormControl(''),
      totalPayable: new FormControl('', [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      amountPaid: new FormControl(0, [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      dueBalance: new FormControl(''),
      cash: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      cashCheckbox: new FormControl(''),
      cardCheckbox: new FormControl(''),
      chequeCheckbox: new FormControl(''),
      OnlineCheckbox: new FormControl(''),
      upiCheckbox: new FormControl(''),
      prepaidCheckbox: new FormControl(''),

      card: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // cardCheckbox:new FormControl(''),
      cheque: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // chequeCheckbox:new FormControl(''),
      online: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // onlineCheckbox:new FormControl(''),
      upi: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // upiCheckbox:new FormControl(''),
      prepaid: new FormControl(0, [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      // prepaidCheckbox:new FormControl(''),
      bankName: new FormControl(''),
      cardType: new FormControl(''),
      lastDigits: new FormControl(''),
      comments: new FormControl(''),
      // medicineDetails: this.fb.array([]) ,
      medicineDetails: this.fb.array([this.newItem()])
    });
  }
  medicineDetails(): FormArray {
    return this.form.get("medicineDetails") as FormArray
  }
  // newItem(): FormGroup {
  //   return this.fb.group({
  //     item: new FormControl('', [Validators.required]),
  //     batch: '',
  //     cost: '',
  //     tax: '',
  //     quantity: '',
  //     totalTax: '',
  //     totalCost: ''
  //   })
  // }
  prepaidBalance
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID']
    })
    this.submitButtonTitle = "Submit";
    this.getFormField();
    this.getDropdown();
    this.setData();
    this.getPreapiad();
    // if(this.SelectItem==true){
    //  this.medicineDetails().at(0).controls['service'].setValidators(Validators.required)
    //   this.form.controls['service'].updateValueAndValidity();
    // }
  }
  getPreapiad() {
  
    let obj = {}
    obj['PID'] = this.PID
    this.histservice.getPrepaidbalance(obj).subscribe(response => {
      this.prepaidBalance = parseInt(response['result'][0].Prepaid)
    })
  }
  change(event) {
    let checkbox = this.form.get('selectedItem').value;
    if (checkbox == 'medicine') {
      this.SelectItem = true;
      this.SelectItem2 = false;
      this.Medicine = 'Medicine'

    } else {
      this.SelectItem = false;
      this.SelectItem2 = true;
      this.Medicine = 'Other item'

    }
  }
  private newItem(): FormGroup {
    return new FormGroup({
      'service': new FormControl(''),
      'batch': new FormControl(''),
      'item': new FormControl(''),
      'cost': new FormControl('', [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      'tax': new FormControl(0, [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      'quantity': new FormControl(1, [Validators.required, Validators.pattern('[0-9]{1,10}')]),
      'totalTax': new FormControl(''),
      'totalCost': new FormControl('',),

    })
  }

  setData() {
    // for (let i = 0; i <= this.medicineDetails.length + 1; i++) {
    this.medicineDetails().at(0).patchValue({
      cost: 0,
      tax: 0,
      quantity: 0,
      totalTax: 0,
      totalCost: 0
    })
    this.form.patchValue({
      totalPayable: 0,
      dueBalance: 0
    })
    // }
  }

  change11(event, i) {

    const arrayLength = this.medicineDetails();

    this.inputValue = parseFloat(event.target.value);
    let tax = parseFloat(this.form.controls['medicineDetails'].value[i]['tax']);
    let quantity = parseFloat(this.form.controls['medicineDetails'].value[i]['quantity']);
    let taxVal = quantity * this.inputValue / 100 * tax;
    let totalCost = (this.inputValue * quantity) + taxVal;

    this.medicineDetails().at(i).patchValue({
      totalTax: taxVal,
      totalCost: totalCost
    })
    this.temp = 0;
    for (let x = 0; x < arrayLength.length; x++) {
      let temp2 = parseFloat(this.form.controls['medicineDetails'].value[x]['totalCost']);
      temp2 >= 0 ? temp2 = temp2 : temp2 = 0;
      this.temp = this.temp + temp2;
    }
    let discount = this.temp * parseFloat(this.form.controls['discountPercent'].value) / 100
    let totalPayable = this.temp - discount
     let amountPaid = parseFloat(this.form.controls['amountPaid'].value)
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      invoiceTotal2: this.temp,
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      discount: discount,
      dueBalance : totalPayable-totalPayable,
     
    })
  }

  change12(event, i) {
    const arrayLength = this.medicineDetails();

    this.inputValue = parseFloat(event.target.value);
    let cost = parseFloat(this.form.controls['medicineDetails'].value[i]['cost']);
    let quantity = parseFloat(this.form.controls['medicineDetails'].value[i]['quantity']);
    let taxVal = quantity * cost / 100 * this.inputValue;
    let totalCost = (cost * quantity) + taxVal;
    this.medicineDetails().at(i).patchValue({
      totalTax: taxVal,
      totalCost: totalCost

    })
    this.temp = 0;

    for (let x = 0; x < arrayLength.length; x++) {
      let temp2 = parseFloat(this.form.controls['medicineDetails'].value[x]['totalCost']);
      temp2 >= 0 ? temp2 = temp2 : temp2 = 0;
      this.temp = this.temp + temp2;
    }
    let discount = this.temp * parseFloat(this.form.controls['discountPercent'].value) / 100
    let totalPayable = this.temp - discount
    let amountPaid = parseFloat(this.form.controls['amountPaid'].value)
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      invoiceTotal2: this.temp,
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      discount:discount,
      dueBalance: totalPayable-totalPayable
      
    })

  }
  change13(event, i) {
    
    const arrayLength = this.medicineDetails();

    this.inputValue = parseFloat(event.target.value);
    let cost = parseFloat(this.form.controls['medicineDetails'].value[i]['cost']);
    let tax = parseFloat(this.form.controls['medicineDetails'].value[i]['tax']);
  
    // let quantity=parseFloat(this.form.controls['medicineDetails'].value[0]['quantity']);
    let taxVal = this.inputValue * cost / 100 * tax;
    let totalCost = (cost * this.inputValue) + taxVal;
    this.medicineDetails().at(i).patchValue({
      totalTax: taxVal,
      totalCost: totalCost
    })
    this.temp = 0;
    for (let x = 0; x < arrayLength.length; x++) {
      let temp2 = parseFloat(this.form.controls['medicineDetails'].value[x]['totalCost']);
      temp2 >= 0 ? temp2 = temp2 : temp2 = 0;
      this.temp = this.temp + temp2;
    }
    let discount =  parseFloat(this.form.controls['discount'].value)
    let discount1 = this.temp * parseFloat(this.form.controls['discountPercent'].value) / 100
    let totalPayable = this.temp - discount1 
    let amountPaid = parseFloat(this.form.controls['amountPaid'].value)
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      invoiceTotal2: this.temp,
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      discount:discount1,
      dueBalance: totalPayable - totalPayable

    })

  }
  change14(event) {
    this.inputValue = parseFloat(event.target.value);
    let invoiceTotal2 = parseFloat(this.form.get('invoiceTotal2').value);
    let discount = invoiceTotal2 * this.inputValue / 100;
    let totalPayable = invoiceTotal2 - discount;
    let amountPaid = parseFloat(this.form.get('amountPaid').value);
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      discount: discount,
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      dueBalance: totalPayable-totalPayable
    })
  }
  change15(event) {
    
    this.inputValue = parseFloat(event.target.value);
    let invoiceTotal2 = parseFloat(this.form.get('invoiceTotal2').value);
    let discountPercent = this.inputValue * 100 / invoiceTotal2
    let totalPayable = invoiceTotal2 - this.inputValue;
    // let amountPaid = parseFloat(this.form.get('amountPaid').value);
    // let dueBalance = totalPayable - amountPaid
    let amountPaid = parseFloat(this.form.get('amountPaid').value);
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      discountPercent: discountPercent = Math.round(discountPercent),
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      dueBalance: totalPayable-totalPayable
    })
  }
  change16(event) {
    
    this.inputValue = parseFloat(event.target.value);
    let totalPayable = parseFloat(this.form.get('totalPayable').value);
    let dueBalance = totalPayable - this.inputValue
    this.form.patchValue({
      dueBalance: dueBalance
    })
  }
  change30(event) {
    
    // this.inputValue = parseFloat(event.target.value);
    let amountPaid = parseFloat(this.form.get('amountPaid').value);
    let totalPayable = parseFloat(this.form.get('totalPayable').value);
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      dueBalance: dueBalance
    })
  }
  paymentCss = '';
  change17(event) {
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
  change18(event) {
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
  change19(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        card: 0,
        cash: 0,
        online: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change20(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        card: 0,
        cheque: 0,
        cash: 0,
        upi: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change21(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        card: 0,
        cheque: 0,
        online: 0,
        cash: 0,
        prepaid: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }
  change22(event) {
    this.paymentCss = '';
    let totalval = this.form.get('amountPaid').value;
    this.inputValue = parseFloat(event.target.value);
    if (totalval == this.inputValue) {
      this.form.patchValue({
        card: 0,
        cheque: 0,
        online: 0,
        upi: 0,
        cash: 0,
      });
    }
    else if (totalval < this.inputValue) {
      this.paymentCss = 'text-danger';
    }
  }


  addForm() {
    this.medicineDetails().push(this.newItem());
  }

  removeForm(i: number) {
    const medicineDetails = this.medicineDetails();
    if (medicineDetails.length > 1) {
      this.medicineDetails().removeAt(i);
    }
    this.temp = 0;
    for (let x = 0; x < medicineDetails.length; x++) {
      let temp2 = parseFloat(this.form.controls['medicineDetails'].value[x]['totalCost']);
      this.temp = this.temp + temp2;
    }
    let discount = parseFloat(this.form.controls['discount'].value)
    let totalPayable = this.temp + discount
    let amountPaid = parseFloat(this.form.controls['amountPaid'].value)
    let dueBalance = totalPayable - amountPaid
    this.form.patchValue({
      invoiceTotal2: this.temp,
      totalPayable: totalPayable,
      amountPaid: totalPayable,
      dueBalance: dueBalance
    })
  }

  isButtonDisabled = false;

  SubmitData(data) {
    
    this.submitted = true;
    this.isButtonDisabled = true;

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
          'invoiceType': data.selectedItem,
          'date': data.date,
          'medicineDetails': data.medicineDetails,
          'invoiceTotal': data.invoiceTotal2,
          'cgst': data.cgst,
          'sgst': data.sgst,
          'discountPercent': data.discountPercent,
          'discount': data.discount,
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
          'PID': this.PID
        }
        if (data.prepaid <= this.prepaidBalance) {
          this.histservice.submitInvoiceForPatient(input).subscribe(response => {
            if (response.msg) {
              this.router.navigate(['/patient/show-patient-profile'], { queryParams: { PID: this.PID } });

              this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
            } else {
              this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
            }
          });
        } else {
          this.toast.error({ detail: "Error Message", summary: "Prepaid balance not available", duration: ApiService.PopupTimeout });

        }
      }
      else if (totalamountPaid > totaltexVal) {
        this.toast.error({ detail: "error", summary: 'Total amount is less than amount paid', duration: ApiService.PopupTimeout });
      }
      else {
        this.toast.error({ detail: "error", summary: 'Total amount is greater than amount paid', duration: ApiService.PopupTimeout });
      }
    }
    setTimeout(() => {
      this.isButtonDisabled = false;
    }, 15000); // Enable the button after 2 seconds
  }

  getDropdown() {
    this.histservice.getDropdownForInvoice().subscribe(data => {
      this.forms3.push(data['result']);
    });
    //     this.forms3 = [{
    //   "Clinic": [
    //     {
    //       "key": 40,
    //       "label": "Delhi"
    //     },
    //     {
    //       "key": 1,
    //       "label": "Faridabad"
    //     },
    //     {
    //       "key": 41,
    //       "label": "ghaziabad"
    //     },
    //     {
    //       "key": 9,
    //       "label": "Gurugram"
    //     }
    //   ],
    //   "CardType": [
    //     {
    //       "key": 44,
    //       "label": "Credit Card"
    //     },
    //     {
    //       "key": 45,
    //       "label": "Debit card"
    //     }
    //   ]
    // }]
  }


  getFormField() {
    this.forms.push([
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "1h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "dropdown",
      //       "name": "invoiceType",
      //       "formControlName": "invoiceType",
      //       "label": "Invoioce Type",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //       "options": [
      //         {
      //           key: 201,
      //           label: 'Medicine',
      //         },
      //         {
      //           key: 202,
      //           label: 'Other',
      //         }
      //       ]
      //     },
      //     {
      //       "type": "dropdown",
      //       "name": "branch",
      //       "formControlName": "branch",
      //       "label": "Branch/ Location",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //       "options": [
      //         {
      //           key: 251,
      //           label: 'Continua Kids, Delhi',
      //         },
      //         {
      //           key: 252,
      //           label: 'Continua Kids, Gurgaon',
      //         },
      //         {
      //           key: 253,
      //           label: 'Continua Kids, Noida',
      //         }
      //       ]
      //     },
      //     {
      //       "type": "datetime-local",
      //       "name": "date",
      //       "formControlName": "date",
      //       "label": "Date",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4"
      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "2h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "item",
      //       "formControlName": "item",
      //       "label": "Item",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "batch",
      //       "formControlName": "batch",
      //       "label": "Batch",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-1",
      //     },
      //     {
      //       "type": "text",
      //       "name": "cost",
      //       "formControlName": "cost",
      //       "label": "Cost/ Unit",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",

      //     },
      //     {
      //       "type": "text",
      //       "name": "tax",
      //       "formControlName": "tax",
      //       "label": "Tax (%)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-1",

      //     },
      //     {
      //       "type": "text",
      //       "name": "quantity",
      //       "formControlName": "quantity",
      //       "label": "Quantity",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",

      //     },
      //     {
      //       "type": "text",
      //       "name": "totalTax",
      //       "formControlName": "totalTax",
      //       "label": "Total Tax",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "totalCost",
      //       "formControlName": "totalCost",
      //       "label": "Total Cost",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "1h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "invoiceTotal",
      //       "formControlName": "invoiceTotal",
      //       "label": "Invoice Total: ₹",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "cgst",
      //       "formControlName": "cgst",
      //       "label": "CGST: ₹",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "sgst",
      //       "formControlName": "sgst",
      //       "label": "SGST: ₹",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",

      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "2h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "discountPercent",
      //       "formControlName": "discountPercent",
      //       "label": "Discount (%)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "discount",
      //       "formControlName": "discount",
      //       "label": "Discount (INR)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "discountReason",
      //       "formControlName": "discountReason",
      //       "label": "Discount Reason",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",

      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "1h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "totalPayable",
      //       "formControlName": "totalPayable",
      //       "label": "Total Payable (INR)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "amountPaid",
      //       "formControlName": "amountPaid",
      //       "label": "₹ Amount Paid",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "dueBalance",
      //       "formControlName": "dueBalance",
      //       "label": "₹ Due Balance",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",

      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "2h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "cash",
      //       "formControlName": "cash",
      //       "label": "Payment Mode (Cash)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "card",
      //       "formControlName": "card",
      //       "label": "Payment Mode (Card)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "cheque",
      //       "formControlName": "cheque",
      //       "label": "Payment Mode (Cheque)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",

      //     },
      //     {
      //       "type": "text",
      //       "name": "online",
      //       "formControlName": "online",
      //       "label": "Payment Mode (Online)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "upi",
      //       "formControlName": "upi",
      //       "label": "Payment Mode (UPI)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //     {
      //       "type": "text",
      //       "name": "prepaid",
      //       "formControlName": "prepaid",
      //       "label": "Payment Mode (Prepaid)",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-2",
      //     },
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "1h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "bankName",
      //       "formControlName": "bankName",
      //       "label": "Bank Name",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "cardType",
      //       "formControlName": "cardType",
      //       "label": "Card Type",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",
      //     },
      //     {
      //       "type": "text",
      //       "name": "lastDigits",
      //       "formControlName": "lastDigits",
      //       "label": "Card # last 4 digitCard # last 4 digit",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-4",

      //     }
      //   ]
      // },
      // {
      //   "type": "row",
      //   "name": "",
      //   "formControlName": "",
      //   "label": "",
      //   "align": "2h",
      //   "value": "",
      //   "className": "",
      //   "childControl": [
      //     {
      //       "type": "text",
      //       "name": "comments",
      //       "formControlName": "comments",
      //       "label": "Transaction Id/ Comments",
      //       "align": null,
      //       "value": "",
      //       "className": "col-sm-12",
      //     }
      //   ]
      // },

    ])
  }
}
