// A small, demo-friendly module for showing off the skills.
// It is intentionally simple so your audience can follow along on screen.

/**
 * Apply a percentage discount to a price.
 * (Notice: this version has NO docs and NO tests yet — that's on purpose,
 *  so you can generate them live with the skills.)
 */
function calculateDiscount(price, percentage) {
  if (percentage < 0 || percentage > 100) {
    throw new RangeError("percentage must be between 0 and 100");
  }
  const discounted = price - (price * percentage) / 100;
  return Math.round(discounted * 100) / 100;
}

/**
 * Apply a discount to every item in a cart and return the new total.
 */
function applyCartDiscount(cart, percentage) {
  let total = 0;
  for (const item of cart) {
    total += calculateDiscount(item.price, percentage);
  }
  return total;
}

module.exports = { calculateDiscount, applyCartDiscount };
