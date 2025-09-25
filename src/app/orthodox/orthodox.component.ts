import { Component, OnInit, OnDestroy } from '@angular/core';
import { SidebarService } from '../services/sidebar.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-orthodox',
  templateUrl: './orthodox.component.html',
  styleUrls: ['./orthodox.component.css']
})
export class OrthodoxComponent implements OnInit, OnDestroy {
  isSidebarCollapsed = false;
  private sidebarSubscription: Subscription = new Subscription();

  constructor(private sidebarService: SidebarService) { }

  ngOnInit(): void {
    this.sidebarSubscription = this.sidebarService.isCollapsed$.subscribe(
      collapsed => this.isSidebarCollapsed = collapsed
    );
  }

  ngOnDestroy(): void {
    this.sidebarSubscription.unsubscribe();
  }

}
