import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { AdDirective } from './ad.directive';
import { AdItem } from './ad-item';
import { AdComponent } from './ad.component';

@Component({
  selector: 'app-ad-banner',
  template: `
    <div class="ad-banner-example">
      <ng-template adHost></ng-template>
    </div>
  `,
})
export class AdBannerComponent implements OnInit, OnDestroy {
  @Input() ads: AdItem[] = [];
  @Input() componentName: string = '';
  @Output() closePoup = new EventEmitter();
  @Output() closePoup2 = new EventEmitter();


  currentAdIndex = -1;

  @ViewChild(AdDirective, { static: true }) adHost!: AdDirective;
  interval: any | undefined;

  ngOnInit(): void {
  }

  ngOnDestroy() {}

  loadComponent(componentName) {
    
    // this.currentAdIndex = (this.currentAdIndex + 1) % this.ads.length;
    // const adItem = this.ads[0];
    let adItems = this.ads.filter((x) => x['componentName'] === componentName);
    if (adItems.length > 0) {
      const adItem = adItems[0];
      const viewContainerRef = this.adHost.viewContainerRef;
      viewContainerRef.clear();
      const componentRef = viewContainerRef.createComponent<AdComponent>(
        adItem.component
      );
    }
  }
}
