const stocks = {};

function Empty() {
  if (Object.keys(stocks).length === 0) {
    return "The stock is empty.";
  }
  return "The stock is not empty."
}

function buy(symbol, shares) {
  if (!stocks[symbol]) {
    stocks[symbol] = 0;
  }
  stocks[symbol] += shares;
}

function sell(symbol, shares) {
  const ownedShares = stocks[symbol] || 0;

  if (shares > ownedShares) {
    throw new Error('Not possible to sell this number of shares');
  }

  stocks[symbol] -= shares;
  
  if (stocks[symbol] === 0) {
    delete stocks[symbol];
  }
}

function unique(symbol,shares){
    let count = 0; 
    for (const key of Object.keys(stocks)){
        count += 1; 
    }
    return count;
}

function howMany(symbol) {
  return stocks[symbol] || 0;
}


exports.stocks = stocks;
exports.Empty = Empty;
exports.buy = buy;
exports.sell = sell;
exports.unique = unique;
exports.howMany = howMany;