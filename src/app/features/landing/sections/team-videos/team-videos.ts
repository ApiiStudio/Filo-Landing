import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LucidePlay, LucideX } from '@lucide/angular';

interface Member {
  name: string;
  role: string;
  avatar: string; // public/team/...
  video: string; // public/team/...
}

@Component({
  selector: 'app-team-videos',
  standalone: true,
  imports: [LucidePlay, LucideX],
  templateUrl: './team-videos.html',
  styleUrl: './team-videos.css',
})
export class TeamVideos implements AfterViewInit, OnDestroy {
  // EDITAR: nombres, roles y rutas reales
  readonly members: Member[] = [
    { name: 'Joaquín Sambanca ', role: 'Estrategia y dirección', avatar: '/team/joaco.jpg', video: '/team/integrante-1.mp4' },
    { name: 'Camila', role: 'Dirección creativa', avatar: '/team/cami.jpg', video: '/team/integrante-2.mp4' },
  ];

  selected = signal<Member | null>(null);

  private platformId = inject(PLATFORM_ID);
  private host = inject(ElementRef) as ElementRef<HTMLElement>;
  private trigger: ScrollTrigger | null = null;

  open(m: Member): void {
    this.selected.set(m);
    if (isPlatformBrowser(this.platformId)) document.documentElement.style.overflow = 'hidden';
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.selected.set(null);
    if (isPlatformBrowser(this.platformId)) document.documentElement.style.overflow = '';
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const cards = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.team-card'));
    gsap.set(cards, { opacity: 0, y: 50 });
    this.trigger = ScrollTrigger.create({
      trigger: this.host.nativeElement,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(cards, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }),
    });
  }

  ngOnDestroy(): void {
    this.trigger?.kill();
    if (isPlatformBrowser(this.platformId)) document.documentElement.style.overflow = '';
  }
}