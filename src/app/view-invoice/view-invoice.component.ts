import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { DoctorService } from '../common/services/doctor.service';
@Component({
  selector: 'app-view-invoice',
  templateUrl: './view-invoice.component.html',
  styleUrls: ['./view-invoice.component.scss']
})
export class ViewInvoiceComponent implements OnInit {
  appointmentId;
  showSpinner=false;
  patientName;
  dob;
  patientId;
  invoiceNo;
  invoiceDate;
  serviceName;
  fee;
  cgst;
  sgst;
  subTotal;
  amountPaid;
  balanceAmount;
  discountPercent;
  CardNumber;
  CardType;
  Comments;
  invoiceInfo:any[]=[];
  showCardDetails=false;
  Branch
  constructor(private route:ActivatedRoute,private doctorservice:DoctorService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
      this.appointmentId=params['Id']
    })
    this.invoiceData()
  }
  invoiceData(){
    let obj ={
      appointmentId:this.appointmentId
    }
    this.doctorservice.invoiceDetails(obj).subscribe((response)=>{
      console.log(response)
      this.invoiceInfo=response['result']['0']
      this.patientName=this.invoiceInfo['Name']
      this.dob=this.invoiceInfo['DOB']
      this.patientId=this.invoiceInfo['UHID']
      this.invoiceNo=this.invoiceInfo['InvoiceNo']
      this.invoiceDate=this.invoiceInfo['Date']
      this.serviceName=this.invoiceInfo['Procedure']
      this.fee=this.invoiceInfo['InvoiceTotal']
      this.cgst=this.invoiceInfo['CGST']
      this.sgst=this.invoiceInfo['SGST']
      this.subTotal=this.invoiceInfo['TotalPayable']
      this.amountPaid=this.invoiceInfo['AmountPaid']
      this.balanceAmount=this.invoiceInfo['Balance']
      this.discountPercent=this.invoiceInfo['discountPercent']
      this.CardNumber=this.invoiceInfo['CardNumber']
      this.CardType=this.invoiceInfo['CardType']
      this.Comments=this.invoiceInfo['Comments']
      this.Branch=this.invoiceInfo['Branch']
      if(this.CardType && this.CardNumber){
        this.showCardDetails=true
      }else{
        this.showCardDetails=false
      }
    })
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
