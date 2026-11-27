// The deals. Each one was found and checked in this session on
// 27 November 2026 (Black Friday itself), reading the price at the store
// named or in a deals source that names the store. Every deal carries:
//   id, title, store, category, price, was — the sale and usual prices
//   url — a link to the product at that store
//   checked — when the price was read (UTC)
//   source — where the price was read
//   verdict — new-low / strong / good: is it really a deal?
//   evidence — the honest reason for that verdict
//   alsoAt — the same product at another store, where confirmed
//   note — a code or condition a shopper needs to get the price
//
// Verdicts mean: new-low = the lowest price the sources report for this
// product, ever; strong = a deep cut (usually 40%+) that rarely goes this
// low; good = a solid discount, but not the cheapest the product has been.
// Prices move all day on Black Friday — the site says so on every page.

export const deals = [
  {
    id: "airpods-pro-3",
    title: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149,
    was: 249,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    checked: "2026-11-27T07:08:00Z",
    source: "MacRumors, 9to5Toys and CNN Underscored Black Friday live coverage, 25–27 Nov 2026",
    verdict: "new-low",
    evidence:
      "All-time low: $100 under Apple's $249 price, $20 below any earlier Amazon price, and the same $149 at Walmart. MacRumors and 9to5Toys both call it the lowest price yet.",
    alsoAt: [
      { store: "Walmart", price: 149 },
      { store: "Best Buy", price: 149.99 },
    ],
  },
  {
    id: "sony-wh1000xm5",
    title: "Sony WH-1000XM5 noise cancelling headphones",
    store: "Best Buy",
    category: "Audio",
    price: 169.99,
    was: 398,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    checked: "2026-11-27T07:08:00Z",
    source: "Best Buy Black Friday Doorbuster, via DealNews and CNN Underscored, 26–27 Nov 2026",
    verdict: "new-low",
    evidence:
      "Best Buy's Doorbuster at $169.99, $228 off the $398 list. DealNews calls it the best price it has ever seen for a new pair, $29 under the previous low of $198.",
  },
  {
    id: "apple-watch-s12",
    title: "Apple Watch Series 12",
    store: "Amazon",
    category: "Computing",
    price: 299,
    was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    checked: "2026-11-27T07:08:00Z",
    source: "9to5Mac Amazon Black Friday Week day 7 coverage, 25 Nov 2026",
    verdict: "new-low",
    evidence:
      "$100 off to a new all-time low, per 9to5Mac's day 7 Amazon Black Friday coverage — the sharpest Apple Watch price of the sale.",
  },
  {
    id: "dyson-v9",
    title: "Dyson V9 Motorbar cordless stick vacuum",
    store: "Walmart",
    category: "Home",
    price: 270,
    was: 600,
    url: "https://www.walmart.com/search?q=Dyson+V9",
    checked: "2026-11-27T07:08:00Z",
    source: "Yahoo Shopping Black Friday roundup and CNN Underscored vacuum deals, 26–27 Nov 2026",
    verdict: "new-low",
    evidence:
      "55% off and $330 saved — the lowest price Yahoo Shopping has seen for the V9 since its debut a couple of months ago, and the same $270 at Amazon and Best Buy.",
    alsoAt: [
      { store: "Amazon", price: 270 },
      { store: "Best Buy", price: 270 },
    ],
  },
  {
    id: "beats-studio-pro",
    title: "Beats Studio Pro wireless noise cancelling headphones",
    store: "Walmart",
    category: "Audio",
    price: 99,
    was: 299,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    checked: "2026-11-27T07:08:00Z",
    source: "DealNews Walmart Black Friday headphones coverage, verified 27 Nov 2026",
    verdict: "new-low",
    evidence:
      "67% off: $99 against a $299 list, $40 less than Best Buy or Target charge. DealNews calls it the best price it has seen.",
  },
  {
    id: "hisense-98-qd5",
    title: "Hisense 98-inch QD5 Hi-QLED 4K TV",
    store: "Best Buy",
    category: "TV & Home Theatre",
    price: 799.99,
    was: 2500,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5",
    checked: "2026-11-27T07:08:00Z",
    source: "Best Buy Black Friday Doorbuster, via DealNews, 26–27 Nov 2026",
    verdict: "new-low",
    evidence:
      "A 68% cut: $799.99 against a $2,500 list, $1,700 saved. The deepest TV discount in Best Buy's Black Friday sale.",
  },
  {
    id: "macbook-air-m5-13",
    title: "Apple MacBook Air 13-inch, M5 (16GB / 512GB)",
    store: "Best Buy",
    category: "Computing",
    price: 1049,
    was: 1299,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch",
    checked: "2026-11-27T07:08:00Z",
    source: "Best Buy Black Friday sale announcement, via Business Wire, 17 Nov 2026",
    verdict: "strong",
    evidence:
      "$250 off the $1,299 list in Best Buy's own Black Friday announcement — the cheapest current-model MacBook Air in the sale.",
  },
  {
    id: "tcl-65-s4cf",
    title: "TCL 65-inch S4CF 4K HDR Fire TV",
    store: "Best Buy",
    category: "TV & Home Theatre",
    price: 229.99,
    was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF",
    checked: "2026-11-27T07:08:00Z",
    source: "Best Buy Black Friday Doorbuster, via DealNews and USA Today, 26–27 Nov 2026",
    verdict: "strong",
    evidence:
      "51% off, $240 saved — DealNews calls it the best deal it has seen for this model, another $40 drop from two weeks ago.",
  },
  {
    id: "crock-pot-7qt",
    title: "Crock-Pot 7-quart manual slow cooker",
    store: "Walmart",
    category: "Kitchen",
    price: 32,
    was: 80,
    url: "https://www.walmart.com/search?q=Crock-Pot+7-quart+slow+cooker",
    checked: "2026-11-27T07:08:00Z",
    source: "Yahoo Shopping Black Friday roundup, via DailyFoxNews, 25–27 Nov 2026",
    verdict: "strong",
    evidence:
      "60% off, and Yahoo Shopping calls $32 the lowest price it sees anywhere online for this slow cooker.",
  },
  {
    id: "ring-doorbell-2k",
    title: "Ring Battery Doorbell 2K (newest model)",
    store: "Amazon",
    category: "Smart home",
    price: 40,
    was: 100,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    checked: "2026-11-27T07:08:00Z",
    source: "Yahoo Shopping Black Friday roundup and DailyFoxNews Amazon live coverage, 25–27 Nov 2026",
    verdict: "strong",
    evidence:
      "60% off — and it matches the lowest price since this doorbell launched earlier this year, per Yahoo Shopping.",
  },
  {
    id: "ninja-flip",
    title: "Ninja Flip toaster oven and air fryer",
    store: "Amazon",
    category: "Kitchen",
    price: 140,
    was: 250,
    url: "https://www.amazon.com/s?k=Ninja+Flip+toaster+oven+air+fryer",
    checked: "2026-11-27T07:08:00Z",
    source: "DealNews Ninja deals at Amazon and DailyFoxNews Amazon live coverage, 25–27 Nov 2026",
    verdict: "strong",
    evidence:
      "44% off, $110 saved — DealNews notes $140 sits well below the fryer's $198 90-day Amazon average, and it matches the lowest price of the year.",
  },
  {
    id: "beats-solo-4",
    title: "Beats Solo 4 on-ear headphones",
    store: "Best Buy",
    category: "Audio",
    price: 99.99,
    was: 199.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4",
    checked: "2026-11-27T07:08:00Z",
    source: "Best Buy product page and CNN Underscored headphone deals, 26–27 Nov 2026",
    verdict: "strong",
    evidence:
      "Half price — $99.99 against $199.99, with free shipping. Honest note: Yahoo Shopping says the Solo 4 has dipped a little lower before, so this is a strong deal, not a new low.",
    alsoAt: [{ store: "Walmart", price: 99.95 }],
  },
  {
    id: "kate-spade-lucy",
    title: "Kate Spade Lucy wristlet",
    store: "Kate Spade Outlet",
    category: "Fashion",
    price: 26.1,
    was: 139,
    url: "https://www.katespadeoutlet.com/search?q=Lucy+wristlet",
    checked: "2026-11-27T07:08:00Z",
    source: "BradsDeals and Kate Spade Outlet Black Friday listings, 26–27 Nov 2026",
    verdict: "strong",
    evidence:
      "81% off list — $26.10 against $139 in all nine colours, per BradsDeals. The deepest percentage cut in this finder; prices vary by colour, so check before checkout.",
  },
  {
    id: "airtag-2",
    title: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Smart home",
    price: 18,
    was: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    checked: "2026-11-27T07:08:00Z",
    source: "CNN Underscored Apple Black Friday deals and TrendThread Black Friday diary, 27 Nov 2026",
    verdict: "new-low",
    evidence:
      "A new low price for Apple's tracker: $18 against $29, in CNN Underscored's Black Friday Apple coverage published today.",
  },
  {
    id: "roomba-105",
    title: "iRobot Roomba 105 robot vacuum and mop",
    store: "Amazon",
    category: "Home",
    price: 169,
    was: 320,
    url: "https://www.amazon.com/s?k=iRobot+Roomba+105",
    checked: "2026-11-27T07:08:00Z",
    source: "Yahoo Shopping Black Friday roundup, 22 Nov 2026",
    verdict: "strong",
    evidence:
      "47% off, $151 saved — at or near the lowest price of the year for this vacuum-and-mop, per the Yahoo Shopping roundup.",
  },
  {
    id: "beats-solo-buds",
    title: "Beats Solo Buds true wireless earbuds",
    store: "Walmart",
    category: "Audio",
    price: 34,
    was: 80,
    url: "https://www.walmart.com/search?q=Beats+Solo+Buds",
    checked: "2026-11-27T07:08:00Z",
    source: "DealNews Walmart Black Friday headphones coverage, 26–27 Nov 2026",
    verdict: "strong",
    evidence:
      "$34 against $80 — $36 less than Amazon charges right now, and the best price DealNews has seen in new condition.",
  },
  {
    id: "airpods-max-2",
    title: "Apple AirPods Max 2",
    store: "Amazon",
    category: "Audio",
    price: 419,
    was: 549,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2",
    checked: "2026-11-27T07:08:00Z",
    source: "MacRumors and 9to5Toys Amazon Black Friday coverage, 23–25 Nov 2026",
    verdict: "strong",
    evidence:
      "$130 off the $549 list — MacRumors flags it beside the AirPods Pro 3 deal as one of the best Apple audio cuts of the sale.",
  },
  {
    id: "ipad-mini",
    title: "Apple iPad mini",
    store: "Amazon",
    category: "Computing",
    price: 599,
    was: 699,
    url: "https://www.amazon.com/s?k=Apple+iPad+mini",
    checked: "2026-11-27T07:08:00Z",
    source: "9to5Mac Amazon Black Friday Week coverage and TrendThread Black Friday diary, 25–27 Nov 2026",
    verdict: "good",
    evidence:
      "A real cut — $100 off to $599 — but only 14% off, so this is a good price rather than a bargain. Buy it if you want the mini, not for the discount alone.",
  },
  {
    id: "lego-princess-advent",
    title: "LEGO Disney Princess advent calendar 2026 (43298)",
    store: "Walmart",
    category: "Toys",
    price: 30.99,
    was: 44.99,
    url: "https://www.walmart.com/search?q=LEGO+Disney+Princess+advent+calendar",
    checked: "2026-11-27T07:08:00Z",
    source: "Walmart listing, via Yahoo Shopping Black Friday roundup, 25–27 Nov 2026",
    verdict: "good",
    evidence:
      "31% off, $14 saved — and Yahoo Shopping notes the LEGO City and Star Wars advent calendars have already sold out for 2026, while this one is still on sale.",
  },
];
