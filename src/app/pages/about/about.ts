import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ValuePillar {
  title: string;
  detail: string;
}

@Component({
  selector: 'app-about-page',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  protected readonly values: readonly ValuePillar[] = [
    {
      title: 'Traceable Beans',
      detail: 'Every bean is sourced from transparent farm partnerships.',
    },
    {
      title: 'Precision Roasting',
      detail: 'Small-batch profiles are tuned weekly by our roasting team.',
    },
    {
      title: 'Human Hospitality',
      detail: 'Coffee is the craft. Warmth is the service standard.',
    },
  ];
}
