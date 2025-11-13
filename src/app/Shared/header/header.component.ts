import { Component, OnInit, OnDestroy, AfterViewInit, AfterViewChecked } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, AfterViewInit, AfterViewChecked, OnDestroy {
  isActive = false;
  private clickHandlers: Array<{ element: Element; handler: EventListener }> = [];
  private initialized = false; // prevent multiple re-inits

  ngOnInit() {}

  ngAfterViewInit() {
    this.initializeMenusSafely();
  }

  ngAfterViewChecked() {
    // if new dropdowns appear later, reinitialize them
    const categories = document.querySelectorAll('.dropdown-category');
    if (!this.initialized && categories.length > 0) {
      console.log('Reinitializing Mega Menu after view changes...');
      this.initializeMenusSafely();
    }
  }

  ngOnDestroy() {
    this.clickHandlers.forEach(({ element, handler }) => {
      element.removeEventListener('click', handler);
    });
  }

  onButtonClick() {
    this.isActive = !this.isActive;
  }

  private initializeMenusSafely() {
    setTimeout(() => {
      this.initMegaMenu();
      this.preventDropdownClose();
      this.initialized = true;
    }, 100); // short safe delay
  }

  private preventDropdownClose() {
    const dropdownMenus = document.querySelectorAll('.dropdown-menu-mega');
    dropdownMenus.forEach(menu => {
      menu.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    });
  }

  private initMegaMenu() {
    const categories = document.querySelectorAll('.dropdown-category');

    console.log('Found categories:', categories.length);
    if (categories.length === 0) return;

    // Clean old event listeners before re-adding
    this.clickHandlers.forEach(({ element, handler }) => {
      element.removeEventListener('click', handler);
    });
    this.clickHandlers = [];

    categories.forEach((category, index) => {
      const handler = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();

        console.log('Category clicked:', index);

        // Remove active from all categories
        categories.forEach(cat => cat.classList.remove('active'));

        // Add active to clicked category
        category.classList.add('active');

        const target = category.getAttribute('data-target');
        console.log('Target:', target);

        if (!target) {
          console.error('No target found!');
          return;
        }

        // Hide all sub-contents
        const allContents = document.querySelectorAll('.sub-content');
        allContents.forEach(content => content.classList.remove('active'));

        // Show target sub-content
        const targetContent = document.getElementById(target);
        if (targetContent) {
          targetContent.classList.add('active');
          console.log('Added active class to:', target);
        } else {
          console.error('Target content not found for:', target);
        }
      };

      category.addEventListener('click', handler);
      this.clickHandlers.push({ element: category, handler });
    });
  }

  
}
