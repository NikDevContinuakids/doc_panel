import { Type } from '@angular/core';

export class AdItem {
  constructor(public component: Type<any>, public componentName: string, public data: any) {}
}
