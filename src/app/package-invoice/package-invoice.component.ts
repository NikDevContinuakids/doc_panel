import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-package-invoice',
  templateUrl: './package-invoice.component.html',
  styleUrls: ['./package-invoice.component.scss'],
})
export class PackageInvoiceComponent implements OnInit {
  public form: FormGroup;
  pid: any;
  Aid: any;
  inputValue: number;
  rate = 2000;
  serviceName;
  totalSessions;
  usedSession;
  availableSession;
  sessionName: any[] = [];
  packageData: any[] = [];
  price;
  PackageId;
  submitted = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private histservice: historyService,
    private fb: FormBuilder,
    private toast: NgToastService
  ) {
    this.form = this.fb.group({
      serviceName: new FormControl('', Validators.required),
      price: new FormControl('', [
        Validators.required,
        Validators.pattern('[0-9,.]{1,10}'),
      ]),
      taxDiscount: new FormControl(0, [
        Validators.required,
        Validators.pattern('[0-9,.]{1,10}'),
      ]),
      taxInr: new FormControl(0),
      totalCost: new FormControl(''),
      cgst: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      sgst: new FormControl('', Validators.pattern('[0-9,.]{1,10}')),
      invoiceTotal: new FormControl(''),
      sessionName: new FormControl(''),
      totalSessions: new FormControl('', Validators.pattern('[0-9]{1,10}')),
      usedSession: new FormControl('', Validators.pattern('[0-9]{1,10}')),
      availableSession: new FormControl('', Validators.pattern('[0-9]{1,10}')),
      paymentMode: new FormControl(''),
    });

    // this.Aid = JSON.parse(localStorage.getItem('Aid'));
    // this.setData();
  }

  ngOnInit(): void {
    
    this.route.queryParams.subscribe((params) => {
      this.Aid = params['ID'];
    });
   // this.pid = JSON.parse(localStorage.getItem('pid'));
    this.getData();
  }
  getData() {
    
    let obj = {};
    obj['AID'] = this.Aid;
    this.histservice.CreateInvoiceFromPackage(obj).subscribe((response) => {
      debugger;
      this.serviceName = response['result'][0].datas[0].MS_CategoryName;
      let sessionData = response['result'][0].package[0].MPP_PackageName;
      this.totalSessions = response['result'][0].package[0].MPP_TotalSessions;
      this.usedSession = response['result'][0].package[0].MPP_UsedSessions;
      this.availableSession =
        response['result'][0].package[0].MPP_AvailSessions;
      // this.price=response['result'][0].datas[0].MSP_Fee
      this.price = response['result'][0].package[0].MSP_Price;
      this.sessionName = response['result'][0].package;
      this.PackageId = response['result'][0].package[0].MPPID;
      this.pid = response['result'][0].datas[0].M_Patient_MPID
      this.form.patchValue({
        serviceName: this.serviceName,
        price: this.price,
        totalCost: this.price,
        invoiceTotal: this.price,
        sessionName: this.PackageId,
        totalSessions: this.totalSessions,
        usedSession: this.usedSession,
        availableSession: this.availableSession,
      });
    });
  }
  // setData(){
  //   this.form.patchValue({
  //     price:this.rate,
  //     taxDiscount:0,
  //     taxInr:0,
  //     totalCost:this.rate,
  //     invoiceTotal:this.rate
  //   })
  // }
  change(event) {

    this.inputValue = parseFloat(event.target.value);
    let taxInr =
      (this.inputValue * parseFloat(this.form.get('taxDiscount').value)) / 100;
    let totalCost = this.inputValue + taxInr;
    this.form.patchValue({
      taxInr: taxInr,
      totalCost: totalCost,
      invoiceTotal: totalCost,
    });
  }
  change2(event) {
    this.inputValue = parseFloat(event.target.value);
    let fee = parseFloat(this.form.get('price').value);
    let taxInr = (fee * this.inputValue) / 100;
    let totalCost = fee + taxInr;
    this.form.patchValue({
      taxInr: taxInr,
      totalCost: totalCost,
      invoiceTotal: totalCost,
    });
  }
  change3(event) {
    this.inputValue = parseFloat(event.target.value);
    this.form.patchValue({});
  }
  change4(event) {
    this.inputValue = parseFloat(event.target.value);
    this.form.patchValue({});
  }
  change5(event) {
    this.inputValue = parseFloat(event.target.value);
    this.form.patchValue({});
  }
  changeData(event) {
debugger;
    let xData = event.target.value;
    this.packageData = this.sessionName.filter((item) => {
      return item.MPPID == xData;
    });
    this.totalSessions = this.packageData[0].MPP_TotalSessions;
    this.usedSession = this.packageData[0].MPP_UsedSessions;
    this.availableSession = this.packageData[0].MPP_AvailSessions;
    this.PackageId = this.packageData[0].MPPID;
    let dta =parseFloat(this.packageData[0]['MSP_Price'])
    // let dta = this.sessionName;
    
    //  dta.forEach((x) => {
    //   if (x['MPPID'] == xData) {
    //     dta = x['MSP_Price'];
    //   }
    // });
    let taxInr = (parseFloat(this.form.get('taxDiscount').value) * dta) / 100;
    let totalCost = dta + taxInr;
    this.form.patchValue({
      totalSessions: this.totalSessions,
      usedSession: this.usedSession,
      availableSession: this.availableSession,
      price: dta,
      totalCost: totalCost,
      invoiceTotal: totalCost,
    });
  }
  isButtonDisabled = false;

  onSubmit(data) {

    this.submitted = true;
    this.isButtonDisabled = true;
    if (this.form.valid) {
      let input = {
        serviceName: data.serviceName,
        price: data.price,
        taxDiscount: data.taxDiscount,
        taxInr: data.taxInr,
        totalCost: data.totalCost,
        cgst: data.cgst,
        sgst: data.sgst,
        invoiceTotal: data.invoiceTotal,
        sessionName: data.sessionName,
        totalSessions: data.totalSessions,
        usedSession: parseInt(data.usedSession) + 1,
        availableSession: parseInt(data.availableSession) - 1,
        paymentMode: data.paymentMode,
        pid: this.pid,
        Aid: this.Aid,
        PackageId: this.PackageId,
      };
      this.histservice
        .submitPackageInvoiceForAppointment(input)
        .subscribe((response) => {
          if (response.msg) {
            this.router.navigate(['/doctor-appointment']);
            this.toast.success({
              detail: 'Success',
              summary: response.msg,
              duration: ApiService.PopupTimeout,
            });
          } else {
            this.toast.error({
              detail: 'Error Message',
              summary: response.err,
              duration: ApiService.PopupTimeout,
            });
          } // this.router.navigateByUrl('/doctor-appointment');
        });
    }
    setTimeout(() => {
      this.isButtonDisabled = false;
    }, 15000); // Enable the button after 2 seconds

  }
}
