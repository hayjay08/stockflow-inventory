export function addStock(stock, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Invalid quantity");
  }

  return stock + quantity;
}

export function removeStock(stock, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Invalid quantity");
  }

  if (quantity > stock) {
    throw new Error("Insufficient stock");
  }

  return stock - quantity;
}

export function isLowStock(stock, threshold = 10) {
  return stock <= threshold;
}

export function inventoryValue(products) {
  return products.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
}
