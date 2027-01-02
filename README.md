# Unit Converter

A fast, offline unit converter with the everyday units, plus the land and gold units people actually use in Kerala and the Gulf.

**Live demo:** https://itsmefaijas.github.io/unit-converter/

## Categories

| Category | Includes |
|---|---|
| Length | mm, cm, m, km, inch, foot (type `5 ft 6 in`), yard, mile, nautical mile |
| Area & land | m², km², ft², yd² (gaj), are, **cent**, **ground**, **dunam**, acre, hectare, **feddan** |
| Weight & gold | mg, g, kg, tonne, oz, lb, stone, **troy ounce**, **tola**, **pavan** (8 g) |
| Volume | mL, L, m³, US teaspoon/tablespoon/cup/fl oz/gallon, UK gallon, oil barrel |
| Speed | m/s, km/h, mph, knot |
| Data | bit, byte, KB/MB/GB/TB (1000) and KiB/MiB/GiB (1024) |
| Time, energy | seconds to years; J, kJ, cal, kcal, Wh, kWh, BTU |
| Pressure | Pa, kPa, bar, psi (tyres), atm, mmHg |
| Power & AC | W, kW, hp, BTU/h, **AC ton** (ton of refrigeration) |
| Temperature | °C, °F, K |
| Fuel economy | km/L, L/100 km, US mpg, UK mpg |

All factors use exact definitions (for example 1 inch = 2.54 cm, 1 cent = 1/100 acre = 435.6 ft²). Feddan is approximate.

## Features

- Big result plus a table of the value in every unit of the category
- Type it in plain words: `5 cent to sqft`, `22 pavan in g`, `32 psi to bar`, `98.6 F to C`
- Remembers your favourite units per category; swap button; recent conversions; choose how many digits
- Copy the result or a link that opens the same conversion
- Plot area from length × width in square feet, m², cents, grounds and acres, plus the perimeter
- Gold value from weight, karat and today's 24K rate (you type the rate, nothing is fetched)
- Rough AC size for a room, with a hot-climate setting
- Tests check exact definitions and that every pair converts back to the start value

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe
