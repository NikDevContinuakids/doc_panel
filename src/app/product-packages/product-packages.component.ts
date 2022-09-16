import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-product-packages',
  templateUrl: './product-packages.component.html',
  styleUrls: ['./product-packages.component.scss']
})
export class ProductPackagesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  public consult: any[] = [];
  form: any[] = [];
  selectedName: any;
  selectedType: any;
  headerName: string;

  constructor(private histService: historyService) { }

  ngOnInit(): void {
    this.getDetails();

  }

  showData = this.form.values()

  viewPackage(index, item) {
    //set data here
    this.selectedName = item.name;
    this.selectedType = item.type;
    // Renames button text to Joined on clicked
  }

  getDetails() {
    this.histService.getServicePackage().subscribe(response => {
      this.form = response['result'];
    });
  }

  viewData: any = [];
  openModals(id: number) {
    this.viewData = this.form.filter(x => x['Id'] === id);
    this.headerName = 'View Details'; 
  }

  openModal(headerName) {
    this.addModelHeader.emit(headerName);
  }
}
