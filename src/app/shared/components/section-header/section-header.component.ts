import { Component, input } from '@angular/core';

@Component({
  selector: 'ef-section-header',
  standalone: true,
  template: `
    <div
      class="flex flex-col gap-3"
      [class.items-center]="align() === 'center'"
      [class.text-center]="align() === 'center'"
      [class.items-start]="align() === 'start'"
      [class.text-start]="align() === 'start'"
    >
      <div class="inline-flex items-center gap-2.5">
        <span class="h-0.5 w-7 bg-[#E50914] inline-block" aria-hidden="true"></span>
        <span class="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E50914]">
          {{ eyebrow() }}
        </span>
        @if (align() === 'center') {
          <span class="h-0.5 w-7 bg-[#E50914] inline-block" aria-hidden="true"></span>
        }
      </div>

      <h2
        class="font-display font-black uppercase tracking-[0.02em] leading-[0.98] text-white text-4xl sm:text-5xl lg:text-6xl"
      >
        {{ title() }}
      </h2>

      @if (subtitle()) {
        <p class="text-sm sm:text-base lg:text-lg text-zinc-400 leading-relaxed max-w-2xl mt-1">
          {{ subtitle() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly align = input<'start' | 'center'>('start');
}
