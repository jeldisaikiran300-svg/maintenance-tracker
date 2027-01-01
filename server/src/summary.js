const total = (items) => items.reduce((sum, item) => sum + item.amount, 0);

export function summarize(dues, expenses) {
  const collected = total(dues.filter((d) => d.paid));
  const pending = total(dues.filter((d) => !d.paid));
  const spent = total(expenses);
  return { collected, pending, spent, net: collected - spent };
}
