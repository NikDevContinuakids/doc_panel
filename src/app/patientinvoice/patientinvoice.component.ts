import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from '@angular/forms'
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { TableUtil } from '../doctor-appointment/tableUtil';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { PatientregistrationService } from '../common/services/patient-registration.service';
@Component({
  selector: 'app-patientinvoice',
  templateUrl: './patientinvoice.component.html',
  styleUrls: ['./patientinvoice.component.scss']
})
export class PatientinvoiceComponent implements OnInit {

  public form: FormGroup;
  public medicineDetailsForm: FormGroup;
  public forms: any[] = [];
  public forms3: any[] = [];
  public submitted = false;
  showInvoice = false;
  submitButtonTitle: string;
  PID: any;
  ID: any;
  forms4: any;
  procedureVal: any;
  feesVal: any;
  pid: any;
  Aid: any;
  taxVal = 0;
  discountPercentVal = 0;
  // public forms3: any;
  constructor(private fb: FormBuilder, private histservice: historyService,    private patientService: PatientregistrationService,
    private router: Router,
    private toast: NgToastService, private route: ActivatedRoute) {
    this.form = this.fb.group({
      // medicine: new FormControl(''),
      // other: new FormControl(''),
      name: new FormControl(''),
      branch: new FormControl(''),
      // date: new FormControl(''),
      service: new FormControl('', Validators.required),
      invoiceTotal: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      fees: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      taxDiscount2: new FormControl('0', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      tax2: new FormControl(''),
      total2: new FormControl(''),
      invoiceDate: new FormControl((new Date()).toISOString().substring(0, 10), Validators.required),
      invoiceTotal2: new FormControl(''),
      item: new FormControl(''),
      cgst: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      sgst: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      discountPercent: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      discount: new FormControl(''),
      discountReason: new FormControl(''),
      totalPayable: new FormControl(''),
      amountPaid: new FormControl('', [Validators.required, Validators.pattern('[0-9,.]{1,10}')]),
      dueBalance: new FormControl(''),
      cash: new FormControl(0, Validators.required),
      card: new FormControl(0, Validators.required),
      cheque: new FormControl(0, Validators.required),
      online: new FormControl(0, Validators.required),
      upi: new FormControl(0, Validators.required),
      prepaid: new FormControl(0, Validators.required),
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
      // medicineDetails: this.fb.array([]) ,
      medicineDetails: this.fb.array([this.newItem()])
    });
    this.procedureVal = JSON.parse(localStorage.getItem('prodecureVal'));
    this.feesVal = JSON.parse(localStorage.getItem('feesVal'));
    this.pid = JSON.parse(localStorage.getItem('pid'));
    this.Aid = JSON.parse(localStorage.getItem('Aid'));
    this.setData();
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
  prepaidBalance;
  dueBalance=0;
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID']
    })
    let obj={}
    obj['PID']=this.PID
    this.patientService.getDuebalance(obj).subscribe(response=>{
      this.dueBalance=response['result'][0].DueBalance
     
     })
    this.submitButtonTitle = "Submit";
    this.getFormField();
    this.getDropdown();
    this.getPrepaiad()
  }
  private newItem(): FormGroup {
    return new FormGroup({
      'item': new FormControl(''),
      'batch': new FormControl(''),
      'cost': new FormControl(''),
      'tax': new FormControl(''),
      'quantity': new FormControl(''),
      'totalTax': new FormControl(''),
      'totalCost': new FormControl(''),

    })
  }
  getPrepaiad() {

    let obj = {}
    obj['PID'] = this.PID
    this.histservice.getPrepaidbalance(obj).subscribe(response => {
      this.prepaidBalance = response['result'][0].Prepaid
    })
  }

  setData() {
    this.form.patchValue({
      fees: this.feesVal,
      service: this.procedureVal,
      invoiceTotal: this.feesVal,
      taxDiscount2: 0,
      tax2: '',
      total2: this.feesVal,
      invoiceTotal2: this.feesVal,
      discountPercent: 0,
      discount: '',
      totalPayable: this.feesVal,
      amountPaid: this.feesVal,
      dueBalance: 0
    });
  }


  inputValue;
  defaultVal;
  amountPaid = 0;
  change(event) {

    this.inputValue = parseFloat(event.target.value);
    let totalVal = this.inputValue * this.taxVal / 100;
    let totalTax = this.inputValue + totalVal;
    let discountPercentVal = parseFloat(this.form.get('discountPercent').value);
    //  let amountPaid = parseFloat(this.form.get('amountPaid').value);

    let totalVal2 = totalTax * discountPercentVal / 100;
    let totalPayable = totalTax - totalVal2;
    let payableVal = totalPayable - this.amountPaid;

    this.form.patchValue({
      fees: this.inputValue,
      tax2: totalVal,
      total2: totalTax,
      invoiceTotal2: totalTax,
      // totalPayable:this.inputValue
      discount: totalVal2,
      totalPayable: totalPayable,
      amountPaid:totalPayable,
      dueBalance: 0
    });
  }

  change2(event) {
    // this.taxVal=0,
    this.inputValue = parseFloat(event.target.value);
    let totalVal = this.inputValue * this.taxVal / 100;
    let totalTax = this.inputValue + totalVal;
    let discountPercentVal = parseFloat(this.form.get('discountPercent').value);
    // let amountPaid = parseFloat(this.form.get('amountPaid').value);
    let totalVal2 = totalTax * discountPercentVal / 100;
    let totalPayable = totalTax - totalVal2;
    let payableVal = totalPayable - this.amountPaid;


    this.form.patchValue({
      invoiceTotal: this.inputValue,
      tax2: totalVal,
      total2: totalTax,
      invoiceTotal2: totalTax,
      // totalPayable:this.inputValue
      discount: totalVal2,
      totalPayable: totalPayable,
      amountPaid:totalPayable,
      dueBalance: 0
    });
  }

  change3(event) {
    
    this.taxVal = event.target.value;
    this.inputValue = parseFloat(event.target.value);
    let feesVal = parseFloat(this.form.get('fees').value);
    // let invoicetotal = this.form.get('invoiceTotal2').value;

    let totalVal = feesVal * this.inputValue / 100;
    let totalTax = feesVal + totalVal;
    let discountPercentVal = parseFloat(this.form.get('discountPercent').value);
    // let amountPaid = parseFloat(this.form.get('amountPaid').value);

    let totalVal2 = totalTax * discountPercentVal / 100;
    let totalPayable = totalTax - totalVal2;
    let payableVal = totalPayable - this.amountPaid;

    this.form.patchValue({
      tax2: totalVal,
      total2: totalTax,
      invoiceTotal2: totalTax,
      discount: totalVal2,
      totalPayable: totalPayable,
      dueBalance: 0,
      amountPaid: totalPayable
    });
  }

  change4(event) {
    this.discountPercentVal = parseFloat(event.target.value);
    this.inputValue = event.target.value;
    // let feesVal = this.form.get('fees').value;
    let invoicetotal = this.form.get('invoiceTotal2').value;
    // let amountPaid = parseFloat(this.form.get('amountPaid').value);

    let totalVal = invoicetotal * this.inputValue / 100;
    let totalPayable = invoicetotal - totalVal;
    let payableVal = totalPayable - this.amountPaid;

    this.form.patchValue({
      discount: totalVal,
      totalPayable: totalPayable,
      dueBalance: 0,
      amountPaid:totalPayable
    });
  }


  change5(event) {
    
    this.inputValue = event.target.value;
    // let feesVal = this.form.get('fees').value;
    let invoicetotal = this.form.get('invoiceTotal2').value;
    // let amountPaid = parseFloat(this.form.get('amountPaid').value);
    let totalVal = this.inputValue * 100 / invoicetotal;
    let totalPayable = invoicetotal - this.inputValue;
    let payableVal = totalPayable - this.amountPaid;
    this.form.patchValue({
      discountPercent: totalVal = Math.round(totalVal),
      totalPayable: totalPayable,
      dueBalance: 0,
      amountPaid: totalPayable
    });
  }

  change6(event) {
    this.amountPaid = parseFloat(event.target.value);
    let totalPayable = this.form.get('totalPayable').value;
    let payableVal = totalPayable - this.amountPaid
    this.form.patchValue({
      dueBalance: payableVal
    });
  }


  paymentCss = '';
  change7(event) {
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

  change8(event) {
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

  change9(event) {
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

  change10(event) {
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

  change11(event) {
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

  change12(event) {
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

  cashCheckClick(event: any){
    const checkboxValue = event.target.checked;
  if (checkboxValue == true) {
  const sourceValue = this.form.get('amountPaid').value;
  this.form.patchValue({
    cash: sourceValue,
    cardCheckbox: false,
    chequeCheckbox:false,
    OnlineCheckbox: false,
    upiCheckbox: false,
    prepaidCheckbox: false,
    upi: 0,
    cheque: 0,
    online:0,
    card: 0,
    prepaid: 0,
  });
  }else{
    this.form.patchValue({
      cash: 0,
      upi: 0,
      cheque: 0,
      online:0,
      card: 0,
      prepaid: 0,
    });
  }
  }
  cardCheckClick(event: any){
    
    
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
      online:0,
      cash:0,
      prepaid: 0,
    });
  }else{ 
    // this.isChecked = !this.isChecked;
    this.form.patchValue({
      card:0,
      upi: 0,
      cheque: 0,
      online:0,
      cash:0,
      prepaid: 0,
       });
  }
  }
  ChequeCheckClick(event: any){
    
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
      online:0,
      cash:0,
      prepaid: 0,
  });
  }else{
    this.form.patchValue({
      cheque:0,
      upi: 0,
      card: 0,
      online:0,
      cash:0,
      prepaid: 0,
    });
  }
  }
  OnlineCheckClick(event: any){
    const checkboxValue = event.target.checked;
  if (checkboxValue == true) {
  const sourceValue = this.form.get('amountPaid').value;
  this.form.patchValue({
    online: sourceValue,
    cashCheckbox: false,
    cardCheckbox: false,
    chequeCheckbox:false,
    upiCheckbox: false,
    prepaidCheckbox: false,
      upi: 0,
      card: 0,
      cheque: 0,
      cash:0,
      prepaid: 0,
  });
  }else{
    this.form.patchValue({
      online:0,
      upi: 0,
      card: 0,
      cheque: 0,
      cash:0,
      prepaid: 0,
    });
  }
  }
  upiCheckClick(event: any){
    
    const checkboxValue = event.target.checked;
  if (checkboxValue == true) {
  const sourceValue = this.form.get('amountPaid').value;
  this.form.patchValue({
    upi: sourceValue,
    cashCheckbox: false,
    cardCheckbox: false,
    chequeCheckbox:false,
    OnlineCheckbox: false,
    prepaidCheckbox: false,
    card: 0,
    cheque: 0,
    online:0,
    cash:0,
    prepaid: 0,
  });
  }else{
    this.form.patchValue({
      upi: 0,
      card: 0,
      cheque: 0,
      online:0,
      cash:0,
      prepaid: 0,
    });
  }
  }
  prepaidCheckClick(event: any){
    const checkboxValue = event.target.checked;
  if (checkboxValue == true) {
  const sourceValue = this.form.get('amountPaid').value;
  this.form.patchValue({
    prepaid: sourceValue,
    cashCheckbox: false,
    cardCheckbox: false,
    chequeCheckbox:false,
    OnlineCheckbox: false,
    upiCheckbox: false,
    upi: 0,
    card: 0,
    cheque: 0,
    online:0,
    cash:0,
   
    
  });
  }else{
    this.form.patchValue({
    upi: 0,
    card: 0,
    cheque: 0,
    online:0,
    cash:0,
    prepaid:0,
     
    });
  }
  }

  
  // exportPDF() {
  //   //  TableUtil.exportTableToExcel("downloadInvoice","Appointments");
  //    let DATA: any = document.getElementById('downloadInvoice');
  //    html2canvas(DATA).then((canvas) => {
  //      let fileWidth = 208;
  //      let fileHeight = (canvas.height * fileWidth) / canvas.width;
  //      const FILEURI = canvas.toDataURL('image/png');
  //      let PDF = new jsPDF('p', 'mm', 'a4');
  //      let position = 0;
  //      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
  //      PDF.save('Invoice.pdf');
  //    });
  //   }
  // public validate(): void {
  //   if (this.form.invalid) {
  //     for (const control of Object.keys(this.form.controls)) {
  //       this.form.controls[control].markAsTouched();
  //     }
  //   }


  // }


  isButtonDisabled = false;

  generateData(){
    if(!this.dueBalance){
      this.generateInvoice()
    }
  }
  generateInvoice() {
// if(this.dueBalance){
//   alert('you have remaining due balance  ' + this.dueBalance)
// }
    this.submitted = true;
    // if(this.form.controls['invoiceDate'].errors){
    //   alert('Invoice Date is required')
    // }
    let val = this.form.get('cash').value ? this.form.get('cash').value : 0;
    let val2 = this.form.get('card').value ? this.form.get('card').value : 0;
    let val3 = this.form.get('cheque').value ? this.form.get('cheque').value : 0;
    let val4 = this.form.get('online').value ? this.form.get('online').value : 0;
    let val5 = this.form.get('upi').value ? this.form.get('upi').value : 0;
    let val6 = this.form.get('prepaid').value ? this.form.get('prepaid').value : 0;
    let val7 = this.form.get('amountPaid').value ? this.form.get('amountPaid').value : 0;
    let val8 = parseFloat(val) + parseFloat(val2) + parseFloat(val3) + parseFloat(val4) + parseFloat(val5) + parseFloat(val6);

    let test = this.form.get('invoiceDate').value;
    if (val8 == parseFloat(val7)) {
      let data = {
        'service': this.form.get('service').value ? this.form.get('service').value : '',
        'invoiceTotal': parseFloat(this.form.get('invoiceTotal').value) ? parseFloat(this.form.get('invoiceTotal').value) : 0,
        'fees': parseFloat(this.form.get('fees').value) ? parseFloat(this.form.get('fees').value) : 0,
        'taxDiscount2': parseFloat(this.form.get('taxDiscount2').value) ? parseFloat(this.form.get('taxDiscount2').value) : 0,
        'tax2': parseFloat(this.form.get('tax2').value) ? parseFloat(this.form.get('tax2').value) : 0,
        'total2': parseFloat(this.form.get('total2').value) ? parseFloat(this.form.get('total2').value) : 0,
        'invoiceDate': this.form.get('invoiceDate').value ? this.form.get('invoiceDate').value : '',
        'invoiceTotal2': parseFloat(this.form.get('invoiceTotal2').value) ? parseFloat(this.form.get('invoiceTotal2').value) : 0,
        'cgst': parseFloat(this.form.get('cgst').value) ? parseFloat(this.form.get('cgst').value) : 0,
        'sgst': parseFloat(this.form.get('sgst').value) ? parseFloat(this.form.get('sgst').value) : 0,
        'discountPercent': parseFloat(this.form.get('discountPercent').value) ? parseFloat(this.form.get('discountPercent').value) : 0,
        'discount': parseFloat(this.form.get('discount').value) ? parseFloat(this.form.get('discount').value) : 0,
        'discountReason': this.form.get('discountReason').value ? this.form.get('discountReason').value : '',
        'totalPayable': parseFloat(this.form.get('totalPayable').value) ? parseFloat(this.form.get('totalPayable').value) : 0,
        'amountPaid': parseFloat(this.form.get('amountPaid').value) ? parseFloat(this.form.get('amountPaid').value) : 0,
        'dueBalance': parseFloat(this.form.get('dueBalance').value) ? parseFloat(this.form.get('dueBalance').value) : 0,
        'cash': parseFloat(this.form.get('cash').value) ? parseFloat(this.form.get('cash').value) : 0,
        'card': parseFloat(this.form.get('card').value) ? parseFloat(this.form.get('card').value) : 0,
        'cheque': parseFloat(this.form.get('cheque').value) ? parseFloat(this.form.get('cheque').value) : 0,
        'online': parseFloat(this.form.get('online').value) ? parseFloat(this.form.get('online').value) : 0,
        'upi': parseFloat(this.form.get('upi').value) ? parseFloat(this.form.get('upi').value) : 0,
        'prepaid': parseFloat(this.form.get('prepaid').value) ? parseFloat(this.form.get('prepaid').value) : 0,
        'bankName': this.form.get('bankName').value ? this.form.get('bankName').value : '',
        'cardType': this.form.get('cardType').value ? this.form.get('cardType').value : 0,
        'lastDigits': parseFloat(this.form.get('lastDigits').value) ? parseFloat(this.form.get('lastDigits').value) : 0,
        'comments': this.form.get('comments').value ? this.form.get('comments').value : '',
        'AID': this.Aid,
        'PID': this.pid
      }
      if (this.form.valid) {
        this.isButtonDisabled = true;
debugger;
        if (data.prepaid==0 || data.prepaid <= this.prepaidBalance) {

          this.histservice.addAppInvoice(data).subscribe(response => {
            if (response.msg) {
              this.router.navigateByUrl('/doctor-appointment');
              this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
            } else {
              this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
            }
            // this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
            // this.exportPDF();
          });
        } else {
          this.toast.error({ detail: "Error Message", summary: "Prepaid balance not available", duration: ApiService.PopupTimeout });

        }
        setTimeout(() => {
          this.isButtonDisabled = false;
        }, 15000); // Enable the button after 2 seconds
      }
    }

    else if (val8 < parseFloat(val7)) {
      this.toast.error({ detail: "rreor", summary: 'Total amount is less than amount paid', duration: ApiService.PopupTimeout });
    }
    else {
      this.toast.error({ detail: "error", summary: 'Total amount is greater than amount paid', duration: ApiService.PopupTimeout });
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
    // this.medicineDetails().removeAt(i);
  }

  // SubmitData(data) {
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["ID"] =this.ID;
  //     this.histservice.addInvoice(data).subscribe(response => {
  //       this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
  //       this.router.navigateByUrl('/patient/patient-details');
  //     });
  //   }
  //   else{
  //     data["PID"] =this.ID;
  //     this.histservice.addInvoice(data).subscribe(response => {
  //       this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
  //       this.router.navigateByUrl('/patient/patient-details');
  //     });
  //   }
  // }

  getDropdown() {
    this.histservice.getDropdownForInvoice().subscribe(data => {
      this.forms3.push(data['result']);
    });
   
  }

  getFormField() {
    this.forms.push([
     

    ])
  }

}

