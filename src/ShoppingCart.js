class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (!item || !item.name || typeof item.price !== "number") {
      throw new Error("Invalid item");
    }

    if (item.price < 0) {
      throw new Error("Price cannot be negative");
    }

    const existing = this.items.find((i) => i.name === item.name);

    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      this.items.push({
        ...item,
        quantity: item.quantity || 1,
      });
    }
  }

  removeItem(name) {
    const index = this.items.findIndex((item) => item.name === name);

    if (index === -1) {
      throw new Error("Item not found");
    }

    this.items.splice(index, 1);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }

  calculateTotal(discount = 0, tax = 0) {
    if (discount < 0 || discount > 1) {
      throw new Error("Invalid discount rate");
    }

    if (tax < 0 || tax > 1) {
      throw new Error("Invalid tax rate");
    }

    const subtotal = this.calculateSubtotal();
    const discountedTotal = subtotal * (1 - discount);
    const finalTotal = discountedTotal * (1 + tax);

    return Math.round(finalTotal);
  }

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
