import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { provideTranslocoScope, TranslocoDirective } from '@jsverse/transloco';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { CodeExampleComponent } from '../../../shared/code-example/code-example.component';

const REPOSITORY_ROOT: string = 'https://github.com/fenase/BigExcelCreator';
const REPOSITORY_BRANCH: string = '3.5'; // Temporary branch util version 3.5 is released; this will be changed to 'main' once the release is done.
const RULES_PATH: string = 'BigExcelCreator.Analyzers/Rules/';

@Component({
  selector: 'app-analyzer-rule',
  templateUrl: './analyzer-rule.component.html',
  providers: [
    provideTranslocoScope(
      { scope: 'projects/BigExcelCreator/analyzer-rules', alias: 'projects.BigExcelCreator.analyzerRules' },
      { scope: 'projects/BigExcelCreator', alias: 'projects.BigExcelCreator' }
    )
  ],
  imports: [NgIf, TranslocoDirective, SidebarComponent, CodeExampleComponent]
})
export class AnalyzerRuleComponent implements OnDestroy {
  public ruleId = '';
  public metadata?: AnalyzerMetadata;
  private readonly subscription: Subscription;

  // Source links target main; analyzer folders may not appear there until the analyzer changes are published.
  private readonly ruleMetadata: Record<string, AnalyzerMetadata> = {
    BIGEXCEL0001: { severity: 'error', line: 7, analyzer: 'MultipleExcelValidatorsAnalyzer', sourcePath: 'PropertyConfiguration/MultipleExcelValidators' },
    BIGEXCEL0002: { severity: 'warning', line: 6, analyzer: 'DuplicateColumnOrderAnalyzer', sourcePath: 'PropertyConfiguration/DuplicateColumnOrder' },
    BIGEXCEL0003: { severity: 'warning', line: 6, analyzer: 'DuplicateColumnNameAnalyzer', sourcePath: 'PropertyConfiguration/DuplicateColumnName' },
    BIGEXCEL0004: { severity: 'error', line: 3, analyzer: 'UnexportablePropertyAnalyzer', sourcePath: 'PropertyConfiguration/UnexportableProperty' },
    BIGEXCEL0005: { severity: 'info', line: 6, analyzer: 'IgnoredPropertyOptionsAnalyzer', sourcePath: 'PropertyConfiguration/IgnoredPropertyOptions' },
    BIGEXCEL0006: { severity: 'error', line: 6, analyzer: 'EnumTextPropertyTypeAnalyzer', sourcePath: 'PropertyConfiguration/EnumTextPropertyType' },
    BIGEXCEL1001: { severity: 'warning', line: 6, analyzer: 'MissingSecondOperandAnalyzer', sourcePath: 'Validators/MissingSecondOperand' },
    BIGEXCEL1002: { severity: 'error', line: 11, analyzer: 'InvalidListValidatorSourceAnalyzer', sourcePath: 'Validators/InvalidListValidatorSource' },
    BIGEXCEL2001: { severity: 'error', line: 5, analyzer: 'EmptyFormulaAnalyzer', sourcePath: 'Formulas/EmptyFormula' },
    BIGEXCEL2002: { severity: 'error', line: 6, analyzer: 'InvalidConditionalFormatOperandsAnalyzer', sourcePath: 'Formulas/InvalidConditionalFormatOperands' },
    BIGEXCEL3001: { severity: 'error', line: 6, analyzer: 'NegativeStyleIndexAnalyzer', sourcePath: 'Styles/NegativeStyleIndex' },
    BIGEXCEL4001: { severity: 'error', line: 5, analyzer: 'InvalidConstantRangeAnalyzer', sourcePath: 'Ranges/InvalidConstantRange' },
  };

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
      this.metadata = this.ruleMetadata[this.ruleId];
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public getRuleSourceUrl(sourcePath: string): string {
    return `${REPOSITORY_ROOT}/tree/${REPOSITORY_BRANCH}/${RULES_PATH}${sourcePath}`;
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

interface AnalyzerMetadata {
  severity: 'error' | 'warning' | 'info';
  line: number;
  analyzer: string;
  sourcePath: string;
}
