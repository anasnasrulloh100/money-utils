import {
  formatTransactions,
  formatRupiah,
  netPosition,
  totalIncome,
  totalExpenses,
  totalByCategory,
  totalsByMonth,
  filterByClient,
} from "./utils.js";
import { transactions } from "./data.js"; // Assuming transactions is an array of transaction objects

console.log("Formatted Transactions:", formatTransactions(transactions));
console.log("Net Position:", formatRupiah(netPosition(transactions)));
console.log("Total Income:", totalIncome(transactions));
console.log("Total Expenses:", totalExpenses(transactions));
console.log("Total by Category:", totalByCategory(transactions));
console.log("Totals by Month:", totalsByMonth(transactions));
console.log(
  "Transactions for Client 'PT Cahaya':",
  filterByClient(transactions, "PT Cahaya"),
);
console.log(formatRupiah(-900000)); // Example usage of formatRupiah function
