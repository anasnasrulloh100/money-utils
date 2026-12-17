
const formatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount) {
  return formatter.format(Math.abs(amount));
}

export const formatTransactions = (transactions) => {
  return transactions.map(({ description, amount, client }) => `${description} (${client}): ${formatRupiah(amount)}`);
};

export const netPosition = (transactions) => {
  return transactions.reduce((sum, trx) => sum + trx.amount, 0);
};

export const totalIncome = (transactions) => {
  return transactions.filter(({ category }) => category === "income").reduce((sum, trx) => sum + trx.amount, 0);
}; // Total income is calculated by filtering transactions with category "income" and summing their amounts.

export const totalExpenses = (transactions) => {
  return transactions.filter(({ amount }) => amount < 0).reduce((sum, trx) => sum + trx.amount, 0);
}; // Total expenses is calculated by filtering transactions with a negative amount and summing their amounts.

  export const totalByCategory = (transactions) => {
  return transactions.reduce((acc, trx) => {
    acc[trx.category] ??= 0;
    acc[trx.category] += trx.amount;
    return acc;
}, {});
};

export const totalsByMonth = (transactions) => {
  return transactions.reduce((acc, {date, amount}) => {
    const month = date.slice(0, 7); // Get year-month
    acc[month] ??= 0; 
    acc[month] += amount;
    return acc;
  }, {});
};

export const filterByClient = (transactions, client) => {
  const data = transactions.filter((trx) => trx.client === client);
  return data.length > 0 ? data : `No transactions found for client: ${client}`;
};