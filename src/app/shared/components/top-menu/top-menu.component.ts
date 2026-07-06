import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';

import { MenuItem } from '../../../core/models/menu-item';

@Component({
  selector: 'app-top-menu',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatBadgeModule
  ],
  templateUrl: './top-menu.component.html',
  styleUrl: './top-menu.component.scss'
})
export class TopMenuComponent {

  menuItems: MenuItem[] = [

    {
      title: 'Patient Review',
      icon: 'badge'
    },

    {
      title: 'Patient Messages',
      icon: 'mail',
      badge: 3
    },

    {
      title: 'Doctor Messages',
      icon: 'forum'
    },

    {
      title: 'Working Hours',
      icon: 'schedule'
    },

    {
      title: 'Calendar',
      icon: 'calendar_month'
    },

    {
      title: 'Settings',
      icon: 'settings'
    },

    {
      title: 'Health Portal',
      icon: 'description'
    }

  ];

}