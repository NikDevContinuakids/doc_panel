import { Component, ComponentFactoryResolver, Input, OnInit, ViewContainerRef } from "@angular/core";

@Component({
  selector: 'app-dynamic-content',
  template:`<template #alertContainer></template>`,
})

export class DynamicContentComponent implements OnInit {
  @Input() component: any;
  @Input() data: any;

  constructor(public viewContainerRef: ViewContainerRef,
              private componentFactoryResolver: ComponentFactoryResolver) { }

  ngOnInit() {
    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(this.component);
    this.viewContainerRef.clear();

    const componentRef = this.viewContainerRef.createComponent(componentFactory,0);
    // (<DynamicComponentRef>componentRef.instance).data = this.data;
  }
}
