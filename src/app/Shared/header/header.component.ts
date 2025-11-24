import { Component, OnInit, OnDestroy, AfterViewInit, AfterViewChecked } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, AfterViewInit, AfterViewChecked, OnDestroy {
  isActive = false;
  private clickHandlers: Array<{ element: Element; handler: EventListener }> = [];
  private initialized = false; 

  ngOnInit() {}

  ngAfterViewInit() {
    this.initializeMenusSafely();
  }

  ngAfterViewChecked() {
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
    }, 100); 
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

    this.clickHandlers.forEach(({ element, handler }) => {
      element.removeEventListener('click', handler);
    });
    this.clickHandlers = [];

    categories.forEach((category, index) => {
      const handler = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();

        console.log('Category clicked:', index);

        categories.forEach(cat => cat.classList.remove('active'));

        category.classList.add('active');

        const target = category.getAttribute('data-target');
        console.log('Target:', target);

        if (!target) {
          console.error('No target found!');
          return;
        }

        const allContents = document.querySelectorAll('.sub-content');
        allContents.forEach(content => content.classList.remove('active'));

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
