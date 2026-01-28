const portfolio = require('./stockPortfolio');

beforeEach(() => {
  for (const[key,value] of Object.entries(portfolio.stocks)) {
    delete portfolio.stocks[key];
  }
});

test ('Testing key constructor -- success', () => {
    expect(portfolio.stocks).toEqual({});
});

test ('Testing if stock is empty -- success', () => {
    expect(portfolio.Empty()).toEqual("The stock is empty.");
});

test('Testing if purchase adds shares to the portfolio-- success', () => {
  portfolio.buy('AAPL', 5);
  expect(portfolio.stocks['AAPL']).toBe(5);
});

test('Testing non-empty portfolio returns not empty message -- success', () => {
  portfolio.buy('GMR', 5);

  expect(portfolio.Empty()).toBe("The stock is not empty.");
});

test('Testing making a sale -- success', () => {
  portfolio.buy('AAPL', 10);
  portfolio.sell('AAPL', 4);
  expect(portfolio.stocks['AAPL']).toBe(6);
});

test('Testing count of unique ticker symbols -- success', () => {
  portfolio.buy('GMR', 5);
  portfolio.buy('RBLX', 10);

  expect(portfolio.unique()).toBe(2);
});

test('Testing no zero-share stocks remain  -- success', () => {
  portfolio.buy('GMR', 3);
  portfolio.buy('RBLX', 5); 
  portfolio.sell('GMR', 3); 

  expect(portfolio.stocks['GMR']).toBeUndefined(); 
  expect(portfolio.stocks['RBLX']).toBe(5);     
});

test('Testing the number of shares for a given symbol -- success', () => {
  portfolio.buy('GMR', 5);
  portfolio.buy('RBLX', 10);

  expect(portfolio.howMany('GMR')).toBe(5);
  expect(portfolio.howMany('RBLX')).toBe(10);
  expect(portfolio.howMany('AAPL')).toBe(0);
});

test('Testing cannot sell more shares than owned -- success', () => {
  portfolio.buy('GMR', 5);
  expect(() => {portfolio.sell('GMR', 10);}).toThrow(
    'Not possible to sell this number of shares');
});

test('Testing selling a valid number of shares updates the portfolio -- success', () => {
  portfolio.buy('GMR', 5);
  portfolio.sell('GMR', 3);
  expect(portfolio.stocks['GMR']).toBe(2);
});

/* 
I was able to follow the test-first approach going over the red-green-refactor cycle. This
made coding a little easier for me because as I was typing the test, I was able to think of 
ways that I would be able to make them successful. Personally, I thought that this was 
very useful because it gave me a clear view of what I needed to get done as well as what the
assignment was asking of me. I thought that writing simple code than refactoring it was a 
huge positive. It allowed me to not only disect what was being asked of me, but also
understand what the foundation of the code does instead of trying to make it too complicated
and not understanding how to debug it. 
*/