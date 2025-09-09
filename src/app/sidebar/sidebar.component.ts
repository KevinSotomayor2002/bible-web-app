import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CdkDragDrop, moveItemInArray, CdkDragStart, CdkDragEnd } from '@angular/cdk/drag-drop';

interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  sidebarItems: SidebarItem[] = [
    { id: '1', label: 'Home', route: '/home' },
    { id: '2', label: 'Search', route: '/search' },
    { id: '3', label: 'Favorites', route: '/favorites' },
    { id: '4', label: 'History', route: '/history' },
    { id: '5', label: 'Create Widget', route: '/widget' }
  ];

  private isDragging = false;
  private dragTimeout: any;

  // Constrain drag position to stay within drag area only
  constrainDragPosition = (point: any, dragRef: any) => {
    const dragArea = document.querySelector('.drag-area') as HTMLElement;
    if (!dragArea) return point;

    const dragAreaRect = dragArea.getBoundingClientRect();
    
    // Constrain both x and y to stay within the drag area
    const constrainedY = Math.max(
      dragAreaRect.top + 24, // Add padding from top
      Math.min(point.y, dragAreaRect.bottom - 72) // Add padding from bottom
    );
    
    const constrainedX = Math.max(
      dragAreaRect.left + 8,
      Math.min(point.x, dragAreaRect.right - 56)
    );
    
    return {
      x: constrainedX,
      y: constrainedY
    };
  };

  constructor(private router: Router) { }

  ngOnInit(): void { }

  drop(event: CdkDragDrop<SidebarItem[]>): void {
    // Remove hover classes from all items
    this.clearDragHoverStates();
    
    if (event.previousIndex !== event.currentIndex) {
      moveItemInArray(this.sidebarItems, event.previousIndex, event.currentIndex);
      console.log('Items reordered:', this.sidebarItems.map(item => item.label));
    }
  }

  onDragStarted(event: CdkDragStart): void {
    this.isDragging = true;
    console.log('Drag started');
    
    // Add dragging class to body for global styles
    document.body.classList.add('sidebar-dragging');
    
    // Add drag enter/leave event listeners for hover effects
    this.setupDragHoverListeners();
  }

  onDragEnded(event: CdkDragEnd): void {
    // Delay to prevent click from firing immediately after drag
    this.dragTimeout = setTimeout(() => {
      this.isDragging = false;
    }, 100);
    
    // Remove dragging class and clean up hover states
    document.body.classList.remove('sidebar-dragging');
    this.clearDragHoverStates();
    this.removeDragHoverListeners();
    console.log('Drag ended');
  }

  onItemClick(item: SidebarItem, event: Event): void {
    // Prevent navigation if we're dragging
    if (this.isDragging) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    
    // Small delay to ensure drag has fully ended
    setTimeout(() => {
      if (!this.isDragging) {
        console.log('Navigating to:', item.route);
        this.navigateTo(item.route);
      }
    }, 50);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  trackByItemId(index: number, item: SidebarItem): string {
    return item.id;
  }

  // Touch event handlers for better mobile support
  onTouchStart(event: TouchEvent): void {
    event.stopPropagation();
  }

  onTouchMove(event: TouchEvent): void {
    event.stopPropagation();
  }

  onTouchEnd(event: TouchEvent): void {
    event.stopPropagation();
  }

  // Drag hover effect methods
  private setupDragHoverListeners(): void {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
      item.addEventListener('dragenter', this.onDragEnter.bind(this));
      item.addEventListener('dragleave', this.onDragLeave.bind(this));
    });
  }

  private removeDragHoverListeners(): void {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
      item.removeEventListener('dragenter', this.onDragEnter.bind(this));
      item.removeEventListener('dragleave', this.onDragLeave.bind(this));
    });
  }

  private onDragEnter(event: Event): void {
    const target = event.target as HTMLElement;
    const sidebarItem = target.closest('.sidebar-item');
    if (sidebarItem && !sidebarItem.classList.contains('cdk-drag-placeholder')) {
      sidebarItem.classList.add('drag-hover');
    }
  }

  private onDragLeave(event: Event): void {
    const target = event.target as HTMLElement;
    const sidebarItem = target.closest('.sidebar-item');
    if (sidebarItem) {
      sidebarItem.classList.remove('drag-hover');
    }
  }

  private clearDragHoverStates(): void {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
      item.classList.remove('drag-hover');
    });
  }

  ngOnDestroy(): void {
    if (this.dragTimeout) {
      clearTimeout(this.dragTimeout);
    }
    this.removeDragHoverListeners();
  }
}