
import {formatCurrency} from '../../scripts/utils/money.js';

// describe create a test suite - takes a nuame and a function
describe('test suite: formatCurrency', () => {
  // it creates a test- takes a nuame and a function
  
  it('converts cents into dollars', () => {
    // expect - compare a value to another value
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('Works with zero', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('Rounds up to the nearest cent', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

  it('Rounds down to the nearest cent', () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
});


