import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carousel } from '../carousel/carousel';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Carousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  servicesData = [
    {
      title: 'IT Infrastructure Support',
      description: 'Robust digital infrastructure designed for scalability and performance.',
      slug: '/service-detail/it-infrastructure'
    },
    {
      title: 'Cloud & Digital Services',
      description: 'Future-ready cloud platforms and digital transformation solutions.',
      slug: '/service-detail/cloud-services'
    },
    {
      title: 'Startup Enablement',
      description: 'Infrastructure and ecosystem support for startups and innovators.',
      slug: '/service-detail/startup-enablement'
    },
    {
      title: 'Enterprise Solutions',
      description: 'Secure and scalable solutions tailored for large organizations.',
      slug: '/service-detail/enterprise-solutions'
    },
    {
      title: 'Innovation & R&D Support',
      description: 'Collaborative spaces and technology for research-driven growth.',
      slug: '/service-detail/innovation-rd'
    },
    {
      title: 'Facility & Security Services',
      description: '24/7 facility management with advanced safety and security systems.',
      slug: '/service-detail/facility-security'
    }
  ];

  openLocation() {
    window.open('https://maps.google.com/?q=Infopark,Kakkanad,Kochi,Kerala', '_blank');
  }
}