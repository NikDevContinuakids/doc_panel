
// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
// import { IBreadCrumb } from '../breadcrumb/breadcrumb.interface';
// import { filter, distinctUntilChanged } from 'rxjs/operators';

// @Component({
//   selector: 'app-breadcrumb',
//   templateUrl: './breadcrumb.component.html',
//   styleUrls: ['./breadcrumb.component.scss']
// })
// export class BreadcrumbComponent implements OnInit {
//   public breadcrumbs: IBreadCrumb[]

//   constructor(
//     private router: Router,
//     private activatedRoute: ActivatedRoute,
//   ) {
//     this.breadcrumbs = this.buildBreadCrumb(this.activatedRoute.root);
//   }
//   ngOnInit() {
//     // ... implementation of ngOnInit
//   }

//   /**
//    * Recursively build breadcrumb according to activated route.
//    * @param route
//    * @param url
//    * @param breadcrumbs
//    */
//   buildBreadCrumb(route: ActivatedRoute, url: string = '', breadcrumbs: IBreadCrumb[] = []): IBreadCrumb[] {
//     // ... implementation of buildBreadCrumb
//   }
// }

























// import { Component, OnInit, ViewEncapsulation } from '@angular/core';
// import { Router } from '@angular/router';
// import { MenuService } from '../common/services/menu.service';

// @Component({
//   selector: 'breadcrumb',
//   templateUrl: './breadcrumb.component.html',
//   styleUrls: ['./breadcrumb.component.scss'],
//   encapsulation: ViewEncapsulation.None,
// })
// export class BreadcrumbComponent implements OnInit {
//   routeNames = [];

//   constructor(private router: Router, private menuService: MenuService) { }

//   ngOnInit() {
//     this.genBreadcrumb();
//   }

//   genBreadcrumb() {
//     const states = this.router.url.slice(1).split('/');
//     this.routeNames = this.menuService.getMenuLevel(states);
//     this.routeNames.unshift('home');
//   }
// }
// import { Component, OnInit } from "@angular/core";
// import { Router,Event,ActivationStart, ActivatedRouteSnapshot,ActivationEnd,NavigationEnd,NavigationStart} from "@angular/router";
// import { filter, map, buffer, pluck } from "rxjs/operators";

// /**
//  * Check if an angular router 'Event' is instance of 'NavigationEnd' event
//  */
// const isNavigationEnd = (ev: Event) => ev instanceof NavigationEnd;
// /**
//  * Check if an angular router 'Event' is instance of 'NavigationEnd' event
//  */
// const isActivationEnd = (ev: Event) => ev instanceof ActivationEnd;

// @Component({
//   selector: "app-breadcrumb",
//   templateUrl: "./breadcrumb.component.html",
//   styleUrls: ["./breadcrumb.component.scss"]
// })
// export class BreadcrumbComponent implements OnInit {
//   bcLoadedData;
//   bcForDisplay;

//   constructor(private router: Router) {}
//   ngOnInit() {
//     /**
//      * navigationEnd$ is trigered once per completed routing event, in other words
//      * once per loading a component that is in the end of the current route
//      */
//     const navigationEnd$ = this.router.events.pipe(filter(isNavigationEnd));

//     /**
//      * Here we subscribe to all navigation events, in order to update
//      * our route "data", which we will use for the breadcrumb visualization.
//      *
//      * Than we filter the events emitted from the `router` in such way, that we are only
//      * taking action upon a completed router event (in other words we are subscribing only for `ActivationEnd`
//      * events)
//      *
//      * We use pluck to get only the requried bredcrumb data
//      *
//      * The buffer operator accumulates all `data` coming from the router and emmits the accumulated data once
//      * when a `NavigationEnd` event passes troufh `navigationEnd$`
//      *
//      * The `map` in the end is used to reverse the collected data, in order to convert it to more logical
//      * sequence. Without the revers first we will get the data for the current route, after that for it's parent
//      * and so on (that is how the ng router works).
//      */
//      this.router.events
//       .pipe(
//         filter(isActivationEnd),
//         pluck("snapshot"),
//         pluck("data"),
//         buffer(navigationEnd$),
//         map((bcData: any[]) => bcData.reverse())
//       )
//       .subscribe(x => {
//         this.bcLoadedData = x;
//       });
//   }
// }