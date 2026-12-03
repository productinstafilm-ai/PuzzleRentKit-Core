# PuzzleRentKit-Core

Early-stage open-source rental pricing engine. MIT licensed, dependency-free JavaScript.

## Usage

Requires Node.js 18+ for the test runner.

```js
import { quote } from './index.js';
console.log(quote({ daily: 100, days: 2, nextPercent: 50, prePercent: 20 }));
// { rent: 150, extra: 0, total: 150, pre: 30, rest: 120 }
```

All amounts should be expressed in integer monetary units (e.g. cents). The engine rounds rental and surcharge totals to whole units. No currency conversion is performed.

- daily: base rental rate
- days: positive integer rental duration
- nextPercent: percentage charged for each additional day (default 100)
- peakPercent / peakDays: surcharge percentage and number of affected days
- services: additional fixed charges
- prePercent: prepayment percentage (0–100)

Run `npm test` from the repository root.

## Status

Version 0.1.0 is a pricing prototype, not a production booking system. Calendar, inventory, and partner scheduling are planned separately. No public adoption metrics are established. The package is not published to npm.

## Русский

Открытый модуль расчёта стоимости аренды: тариф, дополнительные дни, надбавки, услуги, предоплата и остаток. Коммерческие данные, документы и клиентская информация не входят в этот репозиторий.

## License

MIT. See LICENSE.
