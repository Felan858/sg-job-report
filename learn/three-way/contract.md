# Payment services agreement: the page that matters

*Between Rambutan Shop and Pelican Pay. Both are made up, and so are all orders, payments and rates in this folder.*

| | |
|---|---|
| Fee for each successful payment | 3.4% of the amount plus a fixed fee: SGD 0.50, MYR 1.50, IDR 5,000, THB 10 or USD 0.40, taken in the currency of the payment |
| Rounding | to the cent, half a cent up; Indonesian rupiah to the whole rupiah |
| Payments in other currencies | changed into Singapore dollars at the reference rate of the day (`rates.csv`) less 1% |
| Payouts | payments are collected by calendar day in UTC. Two payouts for each day, one for SGD and one for all other currencies, reach the bank account two working days later. 9 November 2026 is a public holiday |
| Refunds | the amount is taken from the payouts of the day; the fee is not returned |
| Chargebacks | the amount is taken back, plus a fee of SGD 15 (MYR 50, IDR 185,000, THB 390, USD 11.50) |

## The files

| File | One row is | Columns |
|---|---|---|
| `orders.csv.gz` | one order in the shop's own system, November 2026 | `order_id`, `created_at` (Singapore time), `country`, `currency`, `amount`, `status` (paid or refunded), `refunded_at`, `refund_amount` |
| `processor.csv.gz` | one movement at the payment processor | `payment_ref`, `type` (charge, refund, chargeback), `merchant_reference` (the shop's order number, as it was sent), `captured_at_utc`, `currency`, `gross`, `fee`, `net`, `fx_rate`, `net_sgd`, `payout_id` |
| `bank.csv` | one line of the shop's bank statement | `date`, `description`, `debit`, `credit`, `balance` |
| `rates.csv` | the reference rate of one currency on one day | `date`, `currency`, `sgd_per_unit` |
| `check.json` | used by `check()` in the notebook: it can tell how many of your answers are right, not what the answers are | |
