import { Component, OnInit } from '@angular/core';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-view-package',
  templateUrl: './view-package.component.html',
  styleUrls: ['./view-package.component.scss']
})
export class ViewPackageComponent implements OnInit {
  PackageId;
  showSpinner=false;
  patientName;
  dob;
  patientId;
  ReceiptNo;
  invoiceDate;
  ServiceName;
  fee;
  cgst;
  sgst;
  subTotal;
  amountPaid;
  balanceAmount;
  discountPercent;
  Sessions;
  totalPrice;
  tax;
  InvoiceTotal;
  TotalSessions;
  UsedSession;
  PaymentMode;
  PackageName;
  Date;
  invoiceInfo:any[]=[];

  constructor(private histservice:historyService,
    private route:ActivatedRoute) {
    // 
   }

  ngOnInit() {
    
    this.route.queryParams.subscribe(params=>{
      this.PackageId=params['PackageId']
    })
    this.invoiceData()
  }
  invoiceData(){
    ;
    
    let obj ={
      PackageId:this.PackageId
    }
    this.histservice.getDetailedPackageReceipt(obj).subscribe(response=>{
      this.invoiceInfo=response['result']['0']
        this.patientName=this.invoiceInfo['Name']
        this.dob=this.invoiceInfo['DOB']
        this.patientId=this.invoiceInfo['UHID']
        this.ReceiptNo=this.invoiceInfo['ReceiptNo']
        this.invoiceDate=this.invoiceInfo['Date']
        this.ServiceName=this.invoiceInfo['ServiceName']
        this.InvoiceTotal=this.invoiceInfo['InvoiceTotal'] 
        this.TotalSessions=this.invoiceInfo['TotalSessions'] 
        this.UsedSession=this.invoiceInfo['UsedSession'] 
        this.PaymentMode=this.invoiceInfo['PaymentMode'] 
        this.PackageName=this.invoiceInfo['PackageName'] 
        this.Date=this.invoiceInfo['Date'] 
         })
        
    // this.histservice.packageInvDetails(obj).subscribe((response)=>{
    //   console.log(response)
    //   this.invoiceInfo=response['result']['0']
    //   this.patientName=this.invoiceInfo['Name']
    //   this.dob=this.invoiceInfo['DOB']
    //   this.patientId=this.invoiceInfo['UHID']
    //   this.PackageNo=this.invoiceInfo['PackageNo']
    //   this.invoiceDate=this.invoiceInfo['Date']
    //   this.serviceName=this.invoiceInfo['Procedure']
    //   this.fee=this.invoiceInfo['PackageTotal']
    //   this.cgst=this.invoiceInfo['cgst']
    //   this.sgst=this.invoiceInfo['sgst']
    //   this.subTotal=this.invoiceInfo['TotalPayable']
    //   this.amountPaid=this.invoiceInfo['AmountPaid']
    //   this.balanceAmount=this.invoiceInfo['Balance']
    //   this.discountPercent=this.invoiceInfo['discountPercent']
    //   this.Sessions=this.invoiceInfo['Sessions']
    //   this.tax=this.invoiceInfo['Tax']
     
    //   this.totalPrice=this.invoiceInfo['PackagePrice']
    // })
  }

  exportPDF() {
    this.showSpinner=true
    //  TableUtil.exportTableToExcel("downloadInvoice","Appointments");
     let DATA: any = document.getElementById('downloadInvoice');
     html2canvas(DATA).then((canvas) => {
       let fileWidth = 210;
       let fileHeight = (canvas.height * fileWidth) / canvas.width;
       const FILEURI = canvas.toDataURL('image/png');
       let PDF = new jsPDF('p', 'mm', 'a4');
       let position = 0;
       PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
       PDF.save('Invoice.pdf');
       this.showSpinner=false

     });
     
    }
    print(){
      window.print()
    }

}
