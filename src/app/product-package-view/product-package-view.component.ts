import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-package-view',
  templateUrl: './product-package-view.component.html',
  styleUrls: ['./product-package-view.component.scss']
})
export class ProductPackageViewComponent implements OnInit {
  @Input() hello = '';
  constructor() { }

  ngOnInit(): void {
  }

}
