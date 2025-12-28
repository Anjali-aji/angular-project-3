import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-service-detail',
  imports: [],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.css',
})
export class ServiceDetail implements OnInit {
  serviceId: string = '';
  serviceData: any = {};

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.serviceId = this.route.snapshot.params['id'];
    this.loadServiceData();
  }

  loadServiceData() {
    const services: any = {
      'it-infrastructure': {
        title: 'IT Infrastructure Support',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
        description: 'Comprehensive IT infrastructure solutions designed for modern businesses.',
        details: 'Our IT infrastructure support includes high-speed connectivity, secure networks, data center management, and 24/7 technical support to ensure your business operations run smoothly.'
      },
      'cloud-services': {
        title: 'Cloud & Digital Services',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
        description: 'Advanced cloud solutions for digital transformation.',
        details: 'We provide scalable cloud platforms, migration services, and digital transformation consulting to help businesses modernize their operations and improve efficiency.'
      },
      'startup-enablement': {
        title: 'Startup Enablement',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
        description: 'Complete ecosystem support for startups and entrepreneurs.',
        details: 'Our startup enablement program offers flexible workspaces, mentorship, funding guidance, and access to a vibrant community of innovators and industry experts.'
      },
      'enterprise-solutions': {
        title: 'Enterprise Solutions',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
        description: 'Tailored solutions for large-scale organizations.',
        details: 'We deliver enterprise-grade solutions including custom software development, system integration, security implementations, and scalable infrastructure for large organizations.'
      },
      'innovation-rd': {
        title: 'Innovation & R&D Support',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        description: 'Research and development facilities for innovation.',
        details: 'Our innovation labs provide cutting-edge technology resources, collaborative research spaces, and partnerships with academic institutions to drive breakthrough innovations.'
      },
      'facility-security': {
        title: 'Facility & Security Services',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3',
        description: 'Comprehensive facility management and security.',
        details: 'We offer 24/7 facility management, advanced security systems, access control, surveillance, and maintenance services to ensure a safe and productive work environment.'
      }
    };
    
    this.serviceData = services[this.serviceId] || {};
  }
}