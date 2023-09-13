import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-due-balance-invoice',
  templateUrl: './due-balance-invoice.component.html',
  styleUrls: ['./due-balance-invoice.component.scss']
})
export class DueBalanceInvoiceComponent implements OnInit {
  public form: FormGroup;
  forms3:any[]=[]
  submitted=false
  InvNo;
  serviceName;
  invoiceDate;
  invoiceNo;
  amount;
  prepaidBalance;
  PID;
  constructor(private fb:FormBuilder,private historyservice:historyService,private route:ActivatedRoute,private toast:NgToastService,
    private router: Router) { 

    this.form=this.fb.group({
      serviceName: new FormControl(''),
      amount: new FormControl(''),
      totalPayable: new FormControl(''),
      amountPaid: new FormControl(0,Validators.required),
      dueBalance:  new FormControl(0),
      cash:  new FormControl(0,Validators.required),

      card:  new FormControl(0,Validators.required),
      cheque:  new FormControl(0,Validators.required),
      online: new FormControl(0,Validators.required),
      OnlineCheckbox: new FormControl(''),
      upi:  new FormControl(0,Validators.required),
      upiCheckbox:  new FormControl(''),
      prepaid: new FormControl(0,Validators.required),
      prepaidCheckbox: new FormControl(''),
      bankName:  new FormControl(''),
      cardType:  new FormControl(''),
      last4digit:  new FormControl(''),
      comments:  new FormControl(''),
      cashCheckbox:  new FormControl(''),
      cardCheckbox:  new FormControl(''),
      chequeCheckbox:  new FormControl(''),

    })
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
this.InvNo=params['InvoiceNo']
this.PID=params['PID']
    })
    this.getDropdown()
    this.getDetails();
    this.getPreapiad()
  }

  getPreapiad(){
    let obj={}
    obj['PID']=this.PID
    this.historyservice.getPrepaidbalance(obj).subscribe(response=>{
this.prepaidBalance=response['result'][0].Prepaid
    })
  }
  getDetails(){
    
    let obj={}
    obj['InvNO']=this.InvNo
    this.historyservice.dueBalanceInvoice(obj).subscribe(response=>{
this.serviceName=response['result'][0].Service
this.invoiceDate=response['result'][0].InvDate
this.invoiceNo=response['result'][0].Invoice
this.amount=response['result'][0].Amount
this.form.patchValue({
  serviceName:this.serviceName,
  amount:this.amount,
  totalPayable:this.amount,
  amountPaid:this.amount
})
    })
  }
  Change1(e){
    let amountPaid=parseInt(e.target.value)
    let dueBalance=parseInt(this.amount)-amountPaid
    this.form.patchValue({
      dueBalance:dueBalance,
     
    })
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
      cashCheckbox:false,
      chequeCheckbox:false,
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
  getDropdown(){
    this.historyservice.getDropdownForInvoice().subscribe(data=>{
      this.forms3.push(data['result']);
    });
  }
 
  onSubmit(data){
    
    let totalData=parseInt(data.cash)+parseInt(data.card)+parseInt(data.online)+parseInt(data.cheque)+parseInt(data.upi)+parseInt(data.prepaid)
    let amountPaid=parseInt(data.amountPaid)
    if(this.form.valid){
      if(totalData==amountPaid){
    this.submitted=true
    data['InvNo']=this.InvNo
    if(data.prepaid==0 || data.prepaid<=this.prepaidBalance){

    this.historyservice.adddueBalanceInvoice(data).subscribe(response=>{
      if (response.msg) {
        this.router.navigate(['/patient/show-patient-profile'],{queryParams:{PID:this.PID}});
        this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
      } else {
        this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
      }          })
    }else{
      this.toast.error({ detail: "Error Message", summary: "Prepaid Balance Amount Mismatch", duration: ApiService.PopupTimeout });
    }
  }
}else{
  this.toast.error({ detail: "Error Message", summary:"Please fill up required fields", duration: ApiService.PopupTimeout });

}
  }


}
