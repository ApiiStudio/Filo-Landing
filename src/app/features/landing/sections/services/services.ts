import { AfterViewInit, Component, ElementRef, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LucideArrowUpRight, LucidePlus } from '@lucide/angular';
import { SmoothScrollService } from '../../../../core/smooth-scroll';
 
interface Pillar {
  num: string;
  title: string;
  paragraphs: string[];
}
 
@Component({
  selector: 'app-services',
  standalone: true,
  imports: [LucideArrowUpRight, LucidePlus],
  templateUrl: './services.html',
})
export class Services implements AfterViewInit, OnDestroy {
  readonly deliverables = [
    'Una posición clara.',
    'Una identidad que te represente.',
    'Un criterio para tomar mejores decisiones de marca.',
  ];
 
  readonly pillars: Pillar[] = [
    {
      num: '01',
      title: 'Te conocemos a fondo.',
      paragraphs: [
        'Nos tomamos los primeros días para conocer a tu marca y a sus miembros, como también a tu público. Pero NO superficialmente. Vamos lo más profundo que podemos, para que todo el trabajo posterior valga realmente la pena.',
      ],
    },
    {
      num: '02',
      title: 'Una posición propia.',
      paragraphs: [
        'Definimos a quién hablarle, cómo hablarle, qué defiende tu marca, qué te hace diferente y por qué deberían elegirte.',
      ],
    },
    {
      num: '03',
      title: 'Un universo que lo expresa.',
      paragraphs: [
        'Traducimos esa identidad en un posicionamiento con concepto, identidad, voz y dirección visual propios.',
        'Si el proyecto lo necesita, también creamos o renovamos tu identidad gráfica.',
      ],
    },
    {
      num: '04',
      title: 'Claridad para saber cómo avanzar.',
      paragraphs: [
        'Bajamos la estrategia a aplicaciones concretas y guiamos las primeras ejecuciones con vos o tu equipo.',
        'No hablamos solo de piezas de contenido. Hablamos del UNIVERSO que rodea a tu marca.',
      ],
    },
  ];
 
  open = signal<number | null>(null);
 
  private platformId = inject(PLATFORM_ID);
  private host = inject(ElementRef) as ElementRef<HTMLElement>;
  private smoothScroll = inject(SmoothScrollService);
  private triggers: ScrollTrigger[] = [];
 
  private get canHover(): boolean {
    return isPlatformBrowser(this.platformId) && window.matchMedia('(hover: hover)').matches;
  }
 
  // Desktop: abre con hover. Mobile/touch: abre con tap.
  hoverIn(i: number): void {
    if (this.canHover) this.open.set(i);
  }
  hoverOut(): void {
    if (this.canHover) this.open.set(null);
  }
  toggle(i: number): void {
    if (this.canHover) return;
    this.open.set(this.open() === i ? null : i);
  }
 
  goToContact(event: Event): void {
    event.preventDefault();
    this.smoothScroll.scrollTo('#contacto', { duration: 1.4 });
  }
 
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const items = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('[data-reveal]'));
    items.forEach((el) => {
      gsap.set(el, { opacity: 0, y: 40 });
      this.triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }),
        }),
      );
    });
  }
  ngOnDestroy(): void {
    this.triggers.forEach((t) => t.kill());
  }
}