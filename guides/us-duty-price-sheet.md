---
checked: 2026-12-06
---

## Four products from a made-up shop

Say you sell pottery and knitwear from a Shopify shop in the UK. The test shop here is invented, Moorland Kiln & Wool, with a four-row Shopify-style product export: an ash-glaze stoneware bowl (£32, 540 g), a hand-knitted wool hat (£36, 110 g), a printed cotton tea towel (£12.50, 70 g) and a carved oak spoon (£22, 45 g).

1. On **Your products**, choose **Import a product CSV** and pick the file. It found the Title, Variant Price and Variant Grams columns by itself and said "4 products ready to add. Weights read as grams."
2. **Edit** each product, choose what you make from the list, press **Use this code** on the right suggestion, read the official wording, then press **I've read the wording and it describes my product**.
3. Open **US price sheet** and choose whether duty goes in the postage or in a separate US price.
4. Once your shop shows those figures, press **My shop now shows these prices**.

![Screenshot: editing the sample wool hat](/media/guides/us-duty-price-sheet-1.jpg "Editing the sample wool hat: 7.7% duty plus the 10% UK layer plus 2p by weight, with the official tariff wording to confirm")

## Picking the code is the real work

From 29 August 2025 the US removed the $800 threshold below which commercial parcels came in duty free, and a full customs process now applies, product codes included. The [UK government's export guidance](https://www.business.gov.uk/export-from-uk/markets/united-states/de-minimis-shipments-us/) has the details. The app suggests a short list of US codes for each kind of product and shows the full legal wording, from the heading down to the last line, so you can check it before you confirm.

The bowl shows why that step matters. Its two suggestions were 6912.00.48.10 at 9.8% and 6912.00.10.00 at 0.7%. The cheaper line is for articles "of coarse-grained earthenware, or of coarse-grained stoneware" (plus some reddish earthenware with a brown-to-black glaze), according to the [US tariff schedule](https://hts.usitc.gov/search?query=6912.00.10). Whether your clay counts is a question about your clay, and the app leaves it to you. The test used 9.8%.

The hat shows the other wrinkle. Knitted wool hats (6505.00.30.90) pay 25.4¢ per kilo plus 7.7%. At 110 g the weight part came to 2p, so the duty read "17.7% (7.7% + 10% UK layer) + £0.02". The 10% is heading [9903.05.81](https://hts.usitc.gov/search?query=9903.05.81), which adds "the duty provided in the applicable subheading + 10%" for articles the product of the United Kingdom.

## Duty in the postage, or in the price

With duty in the postage, US postage is the label price for the parcel's weight band, plus the duty on the item at your UK price, plus a handling fee, rounded up to the next 50p. The fee defaults to 50p, the figure the app uses for Royal Mail's duty-paid service. For the bowl, 540 g plus 60 g of packaging makes a 600 g parcel, so the £16.50 band. Duty is 19.8% of £32, or £6.34. Then £16.50 + £6.34 + £0.50 = £23.34, which rounds up to £23.50. Each extra bowl in the same parcel adds £6.50.

![Screenshot: the US price sheet for the sample shop](/media/guides/us-duty-price-sheet-2.jpg "The US price sheet for the sample shop, with duty added to US postage")

With duty in the price, the US price is (UK price + fee) ÷ (1 − duty rate), so you still keep your £32 after duty is charged on the higher price. The bowl came out at £41.00 or $53.00, the hat at £45.00, the tea towel at £17.00 and the spoon at £27.00, with postage back to the plain label price. Dollar figures use £1 = $1.30 unless you change it.

## When something changes

After saving the sheet as what the shop shows, the test raised the bowl to £36 and changed the price of the 500 g postage band. **What changed** then said "1 product to update in your shop, 3 unchanged". The bowl's US postage went from £23.50 to £24.50. No product sat in the 500 g band, so that edit moved nothing, and the page did not pretend otherwise.

The what-if box does the same sum before anything happens. Typing 15% for the UK layer took the four US postage figures to £25.00, £21.00, £16.00 and £17.00. Reset it before you save, since the save button is off while a what-if is showing.

A few things to watch:

- The postage bands start as examples, and they are not Royal Mail's prices. Put in what Click & Drop charges you, or every postage figure is made up.
- The tariff data is bundled and only moves when the app is updated. The header said "Revision 22 (2026), in force from 30 Oct 2026". On 6 December 2026, [hts.usitc.gov](https://hts.usitc.gov/) already showed Revision 23. The four rates used here were the same in both, but have a look at your own codes there.
- The textile and wood notes are reminders, not checks. The tea towel and hat got a note about fiber-content labels, and the spoon one about plant-origin declarations for some wooden goods. The app does not know whether yours comply.
- Everything stays in your browser. Download a backup from **Postage and settings** now and then.
