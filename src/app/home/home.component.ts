// home.component.ts
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para ngModel

interface Product {
  category: string;
  name: string;
  price: string;
  favorited: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule], // Agregado FormsModule
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  // Navigation state
  activeNav: string = 'inicio';
  showAnimeBanner: boolean = true; // Mostrar banner anime por defecto
  
  // Responsive state
  isMobile: boolean = false;
  
  // Newsletter
  emailAddress: string = '';
  
  // Carousel properties
  currentSlide: number = 0;
  slideWidth: number = 300; // Width of each product card + margin
  itemsPerView: number = 4; // Items visible at once on desktop
  
  // Products data - 6 items para el carrusel
  products: Product[] = [
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    },
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    },
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    },
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    },
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    },
    {
      category: 'Naruto',
      name: 'Monedero de Rana',
      price: '$120.00',
      favorited: false
    }
  ];

  constructor() {}

  ngOnInit(): void {
    this.checkScreenSize();
  }

  // Getter for maximum slides in carousel
  get maxSlides(): number {
    return Math.max(0, this.products.length - this.itemsPerView);
  }

  // Listen for window resize events
  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkScreenSize();
  }

  // Check if current screen is mobile or desktop
  private checkScreenSize(): void {
    this.isMobile = window.innerWidth <= 768;
    
    if (!this.isMobile) {
      // Adjust carousel settings based on screen size
      if (window.innerWidth >= 1200) {
        this.itemsPerView = 4;
        this.slideWidth = 280;
      } else if (window.innerWidth >= 992) {
        this.itemsPerView = 3;
        this.slideWidth = 300;
      } else {
        this.itemsPerView = 2;
        this.slideWidth = 320;
      }
    }
  }

  // Carousel navigation methods
  scrollCarousel(direction: 'prev' | 'next'): void {
    if (direction === 'next' && this.currentSlide < this.maxSlides) {
      this.currentSlide++;
    } else if (direction === 'prev' && this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  // Jump to specific slide
  goToSlide(slideIndex: number): void {
    if (slideIndex >= 0 && slideIndex <= this.maxSlides) {
      this.currentSlide = slideIndex;
    }
  }

  // Generate array for carousel indicators
  getSlideIndicators(): number[] {
    const totalSlides = Math.ceil(this.products.length / this.itemsPerView);
    return Array(totalSlides).fill(0).map((_, i) => i);
  }

  // Handle heart/favorite click
  onHeartClick(index: number): void {
    console.log('Heart clicked on product:', index);
    this.products[index].favorited = !this.products[index].favorited;
  }

  // Handle navigation clicks
  onNavClick(navItem: string): void {
    console.log('Navigation clicked:', navItem);
    this.activeNav = navItem;
    
    // Toggle banner style for demo purposes
    if (navItem === 'menu') {
      this.showAnimeBanner = !this.showAnimeBanner;
    }
  }

  // Newsletter subscription method
  onSubscribe(): void {
    if (this.emailAddress.trim()) {
      console.log('Suscripción con email:', this.emailAddress);
      
      // Aquí puedes agregar la lógica para enviar el email al backend
      // Por ejemplo: this.newsletterService.subscribe(this.emailAddress)
      
      // Mostrar mensaje de confirmación (opcional)
      alert('¡Gracias por suscribirte a Japan Style!');
      
      // Limpiar el campo
      this.emailAddress = '';
    } else {
      alert('Por favor ingresa un email válido');
    }
  }

  // Footer navigation method
  onFooterClick(section: string): void {
    console.log('Footer section clicked:', section);
    
    // Aquí puedes agregar la navegación específica para cada sección
    switch (section) {
      case 'about':
        // Navegar a página About
        break;
      case 'customer-support':
        // Abrir chat de soporte o navegar a página de contacto
        break;
      case 'account':
        // Navegar a página de cuenta
        break;
      case 'free-ebooks':
        // Navegar a recursos/ebooks
        break;
      default:
        console.log('Navegación a:', section);
    }
  }

  // Product image source helper (for future use)
  getProductImageSrc(category: string): string {
    switch (category) {
      case 'Toriyama':
        return 'assets/images/1.png';
      case 'Naruto':
        return 'assets/images/1.png';
      default:
        return 'assets/images/1.png';
    }
  }

  // Product image class helper (for future use)
  getProductImageClass(category: string): string {
    return '';
  }

  // Toggle banner style method
  toggleBannerStyle(): void {
    this.showAnimeBanner = !this.showAnimeBanner;
  }

  // Additional helper methods for carousel
  canScrollPrev(): boolean {
    return this.currentSlide > 0;
  }

  canScrollNext(): boolean {
    return this.currentSlide < this.maxSlides;
  }

  // Get current visible products (for debugging)
  getCurrentVisibleProducts(): Product[] {
    const start = this.currentSlide;
    const end = start + this.itemsPerView;
    return this.products.slice(start, end);
  }

  // Reset carousel to first slide
  resetCarousel(): void {
    this.currentSlide = 0;
  }

  // Auto-scroll carousel (for future implementation)
  private autoScrollInterval: any;

  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      if (this.currentSlide >= this.maxSlides) {
        this.resetCarousel();
      } else {
        this.scrollCarousel('next');
      }
    }, 3000); // Change slide every 3 seconds
  }

  stopAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }

  // Email validation helper
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Enhanced subscribe method with validation
  onSubscribeEnhanced(): void {
    if (!this.emailAddress.trim()) {
      alert('Por favor ingresa tu email');
      return;
    }

    if (!this.isValidEmail(this.emailAddress)) {
      alert('Por favor ingresa un email válido');
      return;
    }

    // Simular llamada al backend
    console.log('Enviando suscripción:', this.emailAddress);
    
    // Aquí harías la llamada real al servicio
    // this.newsletterService.subscribe(this.emailAddress).subscribe({
    //   next: (response) => {
    //     alert('¡Suscripción exitosa!');
    //     this.emailAddress = '';
    //   },
    //   error: (error) => {
    //     alert('Error en la suscripción. Intenta nuevamente.');
    //   }
    // });

    // Por ahora, solo simulamos éxito
    alert('¡Gracias por suscribirte a Japan Style!');
    this.emailAddress = '';
  }

  // Component lifecycle
  ngOnDestroy(): void {
    this.stopAutoScroll();
  }
}