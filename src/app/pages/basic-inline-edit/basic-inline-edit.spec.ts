import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicInlineEdit } from './basic-inline-edit';

describe('BasicInlineEdit', () => {
  let component: BasicInlineEdit;
  let fixture: ComponentFixture<BasicInlineEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicInlineEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicInlineEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
