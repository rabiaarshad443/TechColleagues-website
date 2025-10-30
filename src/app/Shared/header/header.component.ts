import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, AfterViewInit, OnDestroy {
  isActive = false;
  private clickHandlers: Array<{ element: Element; handler: EventListener }> = [];

  ngOnInit() {
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initMegaMenu();
      this.preventDropdownClose();
    }, 200);
  }

  ngOnDestroy() {
    this.clickHandlers.forEach(({ element, handler }) => {
      element.removeEventListener('click', handler);
    });
  }

  onButtonClick() {
    this.isActive = !this.isActive;
  }

  preventDropdownClose() {
    // Prevent dropdown from closing when clicking inside
    const dropdownMenus = document.querySelectorAll('.dropdown-menu-mega');
    dropdownMenus.forEach(menu => {
      menu.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    });
  }

  initMegaMenu() {
    const categories = document.querySelectorAll('.dropdown-category');

    console.log('Found categories:', categories.length);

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
        console.log('All contents found:', allContents.length);

        allContents.forEach(content => {
          content.classList.remove('active');
        });

        // Show target sub-content
        const targetContent = document.getElementById(target);
        console.log('Target content element:', targetContent);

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