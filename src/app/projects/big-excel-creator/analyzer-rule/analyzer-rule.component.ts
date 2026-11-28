import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { provideTranslocoScope, TranslocoDirective } from '@jsverse/transloco';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-analyzer-rule',
  templateUrl: './analyzer-rule.component.html',
  providers: [
    provideTranslocoScope(
      { scope: 'projects/BigExcelCreator/analyzer-rules', alias: 'projects.BigExcelCreator.analyzerRules' },
      { scope: 'projects/BigExcelCreator', alias: 'projects.BigExcelCreator' }
    )
  ],
  imports: [NgIf, TranslocoDirective, SidebarComponent]
})
export class AnalyzerRuleComponent implements OnDestroy {
  public ruleId = '';
  private readonly subscription: Subscription;

  public readonly menuItems: MenuItem[] = [
    {
      label: 'projects.BigExcelCreator.analyzerRules.categories.property',
      items: [
        this.ruleItem('BIGEXCEL0001'),
        this.ruleItem('BIGEXCEL0002'),
        this.ruleItem('BIGEXCEL0003'),
        this.ruleItem('BIGEXCEL0004'),
        this.ruleItem('BIGEXCEL0005'),
        this.ruleItem('BIGEXCEL0006'),
      ],
    },
    {
      label: 'projects.BigExcelCreator.analyzerRules.categories.validators',
      items: [
        this.ruleItem('BIGEXCEL1001'),
        this.ruleItem('BIGEXCEL1002'),
      ],
    },
    {
      label: 'projects.BigExcelCreator.analyzerRules.categories.formulas',
      items: [
        this.ruleItem('BIGEXCEL2001'),
        this.ruleItem('BIGEXCEL2002'),
      ],
    },
    {
      label: 'projects.BigExcelCreator.analyzerRules.categories.styles',
      items: [this.ruleItem('BIGEXCEL3001')],
    },
    {
      label: 'projects.BigExcelCreator.analyzerRules.categories.ranges',
      items: [this.ruleItem('BIGEXCEL4001')],
    },
  ];

  constructor(route: ActivatedRoute) {
    this.subscription = route.paramMap.subscribe(params => {
      this.ruleId = params.get('ruleId') ?? '';
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private ruleItem(ruleId: string): MenuItem {
    return {
      label: `projects.BigExcelCreator.analyzerRules.${ruleId}.title`,
      icon: PrimeIcons.CODE,
      routerLink: ['/projects/BigExcelCreator/analyzers', ruleId],
      routerLinkActiveOptions: { exact: true },
    };
  }
}
