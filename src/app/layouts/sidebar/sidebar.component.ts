import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimes, faHome, faBox, faHandshake, faInfoCircle, faEnvelope, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

interface MenuItem {
  label: string;
  href?: string;
  icon?: any;
  children?: MenuItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  faTimes = faTimes;
  faHome = faHome;
  faBox = faBox;
  faHandshake = faHandshake;
  faInfoCircle = faInfoCircle;
  faEnvelope = faEnvelope;
  faChevronDown = faChevronDown;
  faChevronUp = faChevronUp;

  menuItems: MenuItem[] = [
    { label: 'Home', href: '#home', icon: this.faHome },
    {
      label: 'Product Categories',
      icon: this.faBox,
      expanded: false,
      children: [
        { label: 'Micro nutrients', href: '/micronutrients', icon: this.faBox },
        { label: 'Bio & Organic Fertilizers', href: '#bio-organic', icon: this.faBox },
        { label: 'Bio Stimulants', href: '#bio-stimulants', icon: this.faBox },
        { label: 'Pesticides', href: '#pesticides', icon: this.faBox }
      ]
    },
    { label: 'Services', href: '#services', icon: this.faHandshake },
    { label: 'About', href: '#about', icon: this.faInfoCircle },
    { label: 'Contact', href: '#contact', icon: this.faEnvelope }
  ];

  onCloseClick() {
    this.closeSidebar.emit();
  }

  onMenuItemClick() {
    this.closeSidebar.emit();
  }

  onSidebarClick(event: Event) {
    event.stopPropagation();
  }

  toggleSubmenu(item: MenuItem, event: Event) {
    event.preventDefault();
    if (item.children && item.children.length > 0) {
      item.expanded = !item.expanded;
    }
  }

  hasChildren(item: MenuItem): boolean {
    return !!(item.children && item.children.length > 0);
  }
}
