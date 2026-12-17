import { TestBed } from '@angular/core/testing';

import { PortofolioServ } from './portofolio-serv';

describe('PortofolioServ', () => {
  let service: PortofolioServ;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortofolioServ);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
