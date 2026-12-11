import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('creates the app and shows its existing title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.title).toBe('Keyword Orgainzer');
    expect(fixture.nativeElement.querySelector('h1').textContent.trim()).toBe('Welcome to Keyword Orgainzer!');
  });

  it('renders the project list at the default route', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    expect(await router.navigateByUrl('/')).toBe(true);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/list');
    expect(fixture.nativeElement.querySelector('app-list')).toBeTruthy();
  });
});
