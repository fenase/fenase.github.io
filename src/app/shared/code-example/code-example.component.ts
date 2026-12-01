import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { NgIf } from '@angular/common';
import { Highlight } from 'ngx-highlightjs';
import { SkeletonModule } from 'primeng/skeleton';
import { HighlightLineNumbers } from 'ngx-highlightjs/line-numbers';

@Component({
    selector: 'app-code-example',
    templateUrl: './code-example.component.html',
    styleUrls: ['./code-example.component.css'],
    imports: [NgIf, Highlight, HighlightLineNumbers, SkeletonModule]
})
export class CodeExampleComponent implements AfterViewInit, OnChanges, OnInit, OnDestroy {

  constructor(
    private readonly translocoService: TranslocoService,
    private readonly httpClient: HttpClient
  ) { }

  @Input({ required: true })
  public examplePath: string = "";

  @Input({ required: true })
  public language: string = "";

  @Input()
  public diagnosticSeverity?: 'error' | 'warning' | 'info';

  @Input()
  public diagnosticLine?: number;

  public example: string = "";

  @ViewChild('codeHost', { static: true })
  private readonly codeHost!: ElementRef<HTMLElement>;

  private langChangeSubscription?: Subscription;
  private exampleSubscription?: Subscription;
  private lineObserver?: MutationObserver;
  private activeLanguage?: string;

  ngAfterViewInit(): void {
    this.lineObserver = new MutationObserver(() => this.markDiagnosticLine());
    this.lineObserver.observe(this.codeHost.nativeElement, { childList: true, subtree: true });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['examplePath'] || changes['language']) && this.activeLanguage) {
      this.loadExample(this.activeLanguage);
      return;
    }

    if (changes['diagnosticSeverity'] || changes['diagnosticLine']) {
      this.markDiagnosticLine();
    }
  }

  ngOnInit(): void {
    this.destroy$ = new Subject();

    this.langChangeSubscription = this.translocoService.langChanges$
      .pipe(
        takeUntil(this.destroy$!)
      )
      .subscribe(lang => {
        this.activeLanguage = lang;
        this.loadExample(lang);
      });
  }

  ngOnDestroy(): void {
    this.lineObserver?.disconnect();
    this.exampleSubscription?.unsubscribe();
    this.destroy$?.next();
    this.destroy$?.complete();
    if (this.langChangeSubscription) { this.langChangeSubscription.unsubscribe(); }
  }

  private destroy$?: Subject<void>;

  private loadExample(lang: string): void {
    this.example = '';
    this.exampleSubscription?.unsubscribe();

    const path = `assets/examples/${lang}/${this.examplePath}.${this.language}`;
    this.exampleSubscription = this.httpClient.get(path, { responseType: 'text' })
      .pipe(takeUntil(this.destroy$!))
      .subscribe(data => {
        this.example = data;
      });
  }

  private markDiagnosticLine(): void {
    this.codeHost.nativeElement.querySelectorAll(
      '.hljs-ln-code.diagnostic-error, .hljs-ln-code.diagnostic-warning, .hljs-ln-code.diagnostic-info'
    ).forEach(line => {
      line.classList.remove('diagnostic-error', 'diagnostic-warning', 'diagnostic-info');
    });

    if (!this.diagnosticSeverity || !this.diagnosticLine) {
      return;
    }

    const line = this.codeHost.nativeElement.querySelector(
      `.hljs-ln-code[data-line-number="${this.diagnosticLine}"]`
    );
    if (line) {
      line.classList.add(`diagnostic-${this.diagnosticSeverity}`);
    }
  }
}

