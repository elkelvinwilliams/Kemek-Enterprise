/* KEMEK Deal Pipeline — PUBLIC dataset. Generated from the master spreadsheet; regenerate via the admin screen (Export → public). */
window.KEMEK_PIPELINE = {
 "research_date": "2026-09-19",
 "generated": "2026-09-19",
 "stages": [
  "Screening",
  "Validating",
  "Shortlist",
  "GO — Deal Room",
  "Bid / Offer",
  "Exchanged",
  "Completed",
  "Passed"
 ],
 "assumptions": [
  {
   "key": "bid_premium_pct",
   "label": "Bid premium over guide",
   "value": 0.0,
   "unit": "%",
   "status": "ASSUMED",
   "note": "Competitive sales often go above the guide. 0% = buy at guide. Raise this to stress the acquisition price."
  },
  {
   "key": "auction_fee",
   "label": "Buyer / admin fee",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Read the seller's fee terms and the legal pack; varies by sale."
  },
  {
   "key": "legal",
   "label": "Legal / conveyancing (purchase)",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Obtain a quote from Setfords (Omotola Balogun) per property — legal-pack review + purchase."
  },
  {
   "key": "survey",
   "label": "Survey",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Level 2/3 survey or specialist (listed / structural) — quote per property."
  },
  {
   "key": "refurb",
   "label": "Refurbishment",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "No refurb figure is evidenced for any property. Enter a costed schedule per property (Kemek refurb template)."
  },
  {
   "key": "professional",
   "label": "Professional / planning",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Architect, planning, listed-building consent, specialist consultants where relevant."
  },
  {
   "key": "contingency_pct",
   "label": "Contingency on refurb + professional",
   "value": 10.0,
   "unit": "%",
   "status": "ASSUMED",
   "note": "Kemek standard 10% — editable."
  },
  {
   "key": "ltv_pct",
   "label": "Bridging loan-to-value on purchase",
   "value": 100.0,
   "unit": "%",
   "status": "ASSUMED",
   "note": "Kemek standard from 4 Nov 2026: a bridge for 100% of the purchase price (was 70%, in line with the Harwood Manor DIPs). A loan of this size usually depends on the lender's valuation or extra security. Editable."
  },
  {
   "key": "rate_month_pct",
   "label": "Bridging interest per month",
   "value": 0.995,
   "unit": "%",
   "status": "ASSUMED",
   "note": "From the Apex (via Knightly) DIP on Harwood Manor — 0.995% pm. Replace with the lender's actual quote."
  },
  {
   "key": "term_months",
   "label": "Bridging term",
   "value": 9,
   "unit": "months",
   "status": "ASSUMED",
   "note": "Apex DIP term. Editable."
  },
  {
   "key": "arrangement_pct",
   "label": "Lender arrangement fee",
   "value": 2.0,
   "unit": "% of loan",
   "status": "ASSUMED",
   "note": "Typical bridging arrangement fee — confirm per DIP."
  },
  {
   "key": "exit_agent_pct",
   "label": "Exit — selling agent fee",
   "value": 1.5,
   "unit": "% of end value",
   "status": "ASSUMED",
   "note": "Typical sole-agency fee — editable."
  },
  {
   "key": "exit_legal",
   "label": "Exit — legal on sale",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Quote per sale."
  },
  {
   "key": "dev_upside",
   "label": "Development / planning upside",
   "value": null,
   "unit": "£",
   "status": "TBD",
   "note": "Kept separate from residential value; not counted in any case until planning is evidenced."
  },
  {
   "key": "lender_costs",
   "label": "Lender costs (valuation, lender legal, admin)",
   "value": 0.0,
   "unit": "£",
   "status": "ASSUMED",
   "note": "0 unless quoted — set per deal from the DIP. Added to finance total."
  },
  {
   "key": "holding_month",
   "label": "Holding costs per month (council tax, utilities, insurance)",
   "value": 0.0,
   "unit": "£/month",
   "status": "ASSUMED",
   "note": "0 unless estimated — set per deal. Multiplied by the bridging term."
  }
 ],
 "tax_tables": {
  "SDLT_RES_HIGHER": {
   "label": "SDLT — residential, higher rates (company / additional dwelling)",
   "bands": [
    [
     0,
     0.05
    ],
    [
     125000,
     0.07
    ],
    [
     250000,
     0.1
    ],
    [
     925000,
     0.15
    ],
    [
     1500000,
     0.17
    ]
   ],
   "flat_pct": 0.0,
   "note": "Company buying residential over £500k can fall into the 15% flat rate unless property-trading/development relief applies — confirm with solicitor."
  },
  "SDLT_NONRES": {
   "label": "SDLT — non-residential / mixed-use",
   "bands": [
    [
     0,
     0.0
    ],
    [
     150000,
     0.02
    ],
    [
     250000,
     0.05
    ]
   ],
   "flat_pct": 0.0,
   "note": "Applies to the Wigan commercial parade."
  },
  "LTT_RES_HIGHER": {
   "label": "LTT (Wales) — residential, higher rates",
   "bands": [
    [
     0,
     0.05
    ],
    [
     180000,
     0.085
    ],
    [
     250000,
     0.1
    ],
    [
     400000,
     0.125
    ],
    [
     750000,
     0.15
    ],
    [
     1500000,
     0.17
    ]
   ],
   "flat_pct": 0.0,
   "note": "If a property qualifies as mixed-use, non-residential LTT (0% to £225k, 1% to £250k, 5% to £1m) would apply instead."
  },
  "LBTT_RES_ADS": {
   "label": "LBTT (Scotland) — residential + ADS",
   "bands": [
    [
     0,
     0.0
    ],
    [
     145000,
     0.02
    ],
    [
     250000,
     0.05
    ],
    [
     325000,
     0.1
    ],
    [
     750000,
     0.12
    ]
   ],
   "flat_pct": 0.08,
   "note": "ADS 8% on the full price for a company / additional dwelling."
  },
  "SDLT_RES_STD": {
   "label": "SDLT — residential, standard rates (individual buying their only dwelling)",
   "bands": [
    [
     0,
     0.0
    ],
    [
     125000,
     0.02
    ],
    [
     250000,
     0.05
    ],
    [
     925000,
     0.1
    ],
    [
     1500000,
     0.12
    ]
   ],
   "flat_pct": 0.0,
   "note": "Applies to an individual who owns no other dwelling at completion. First-time buyer relief (0% to £300,000, 5% to £500,000, none above £500,000) is not modelled: it also requires the buyer to occupy the dwelling as their only or main residence."
  }
 },
 "private_fields": [
  "address",
  "auctioneer",
  "source",
  "research",
  "correction",
  "original_claim",
  "comps",
  "flags",
  "costs",
  "scenarios",
  "size_sqft",
  "size_sqm",
  "income_pcm",
  "commercial",
  "lot",
  "listing",
  "stage_note",
  "sources",
  "bid_analysis",
  "bid_limits",
  "value_basis",
  "funding_target",
  "jv",
  "works_basis"
 ],
 "changelog": [
  {
   "date": "2026-11-25",
   "deal": "KEM-089",
   "pr": "#99"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-088",
   "pr": "#99"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-087",
   "pr": "#98"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-086",
   "pr": "#97"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-085",
   "pr": "#97"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-084",
   "pr": "#97"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-083",
   "pr": "#97"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-082",
   "pr": "#97"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-081",
   "pr": "#96"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-080",
   "pr": "#96"
  },
  {
   "date": "2026-11-24",
   "deal": "KEM-079",
   "pr": "#93"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-075",
   "pr": "#92"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-078",
   "pr": "#91"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-077",
   "pr": "#90"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-076",
   "pr": "#89"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-075",
   "pr": "#88"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-074",
   "pr": "#87"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-052",
   "pr": "#86"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-073",
   "pr": "#85"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-063",
   "pr": "#84"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-063",
   "pr": "#83"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-053",
   "pr": "#82"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-053",
   "pr": "#81"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-072",
   "pr": "#80"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-072",
   "pr": "#79"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-071",
   "pr": "#79"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-070",
   "pr": "#79"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-069",
   "pr": "#78"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-068",
   "pr": "#78"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-063",
   "pr": "#78"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-067",
   "pr": "#77"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-066",
   "pr": "#77"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-065",
   "pr": "#77"
  },
  {
   "date": "2026-11-23",
   "deal": "ALL",
   "pr": "#76"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-064",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-063",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-062",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-061",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-060",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-059",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-058",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-057",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-056",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-055",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-054",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-053",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "ALL",
   "pr": "#75"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-052",
   "pr": "#74"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-051",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-050",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-049",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-048",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-047",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-046",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-045",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-044",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-043",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-042",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-041",
   "pr": "#73"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-040",
   "pr": "#72"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-039",
   "pr": "#72"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-038",
   "pr": "#72"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-037",
   "pr": "#72"
  },
  {
   "date": "2026-11-23",
   "deal": "KEM-036",
   "pr": "#72"
  },
  {
   "date": "2026-11-04",
   "deal": "KEM-035",
   "pr": "#67"
  },
  {
   "date": "2026-11-04",
   "deal": "ALL",
   "pr": "#66"
  },
  {
   "date": "2026-11-04",
   "deal": "KEM-034",
   "pr": "#65"
  },
  {
   "date": "2026-10-27",
   "deal": "KEM-033",
   "pr": "#64"
  },
  {
   "date": "2026-10-26",
   "deal": "KEM-033",
   "pr": "#63"
  },
  {
   "date": "2026-10-26",
   "deal": "KEM-033",
   "pr": "#62"
  },
  {
   "date": "2026-10-25",
   "deal": "KEM-033",
   "pr": "#61"
  },
  {
   "date": "2026-10-24",
   "deal": "KEM-033",
   "pr": "#60"
  },
  {
   "date": "2026-10-23",
   "deal": "KEM-033",
   "pr": "#59"
  },
  {
   "date": "2026-10-23",
   "deal": "KEM-033",
   "pr": "#58"
  },
  {
   "date": "2026-10-22",
   "deal": "KEM-033",
   "pr": "#56"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#55"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#54"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#53"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#52"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#51"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-031",
   "pr": "#50"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#49"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#47"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#46"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#45"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#44"
  },
  {
   "date": "2026-10-16",
   "deal": "KEM-032",
   "pr": "#43"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-027",
   "pr": "#27"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-028",
   "pr": "#25"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-028",
   "pr": "#24"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-028",
   "pr": "#21"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-028",
   "pr": "#20"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-028",
   "pr": "#17"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-014",
   "pr": "#16"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-014",
   "pr": "#12"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-014",
   "pr": "#12"
  },
  {
   "date": "2026-10-01",
   "deal": "KEM-014",
   "pr": "#12"
  },
  {
   "date": "2026-09-29",
   "deal": "KEM-027",
   "pr": "#12"
  },
  {
   "date": "2026-09-28",
   "deal": "KEM-027",
   "pr": "#12"
  },
  {
   "date": "2026-09-28",
   "deal": "KEM-027",
   "pr": "#12"
  },
  {
   "date": "2026-09-28",
   "deal": "KEM-026",
   "pr": "#12"
  },
  {
   "date": "2026-09-28",
   "deal": "KEM-025",
   "pr": "#12"
  },
  {
   "date": "2026-09-26",
   "deal": "KEM-025",
   "pr": "#12"
  },
  {
   "date": "2026-09-26",
   "deal": "KEM-025",
   "pr": "#12"
  },
  {
   "date": "2026-09-25",
   "deal": "KEM-025",
   "pr": "#12"
  },
  {
   "date": "2026-09-22",
   "deal": "KEM-025",
   "pr": "#11"
  },
  {
   "date": "2026-09-22",
   "deal": "KEM-025",
   "pr": "#10"
  }
 ],
 "disclaimer": "Indicative end values are analytical ranges, not formal valuations. Every figure carries its source, date checked and confidence. Legal packs, title, planning and surveys must be checked before any offer is made.",
 "deals": [
  {
   "id": "KEM-014",
   "headline": "Victorian semi, South Norwood — three floors with loft room",
   "area": "South Norwood, Croydon, London",
   "outcode": "SE25",
   "region": "London",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed + loft room",
   "guide": [
    160000,
    160000
   ],
   "guide_label": "£160k+ guide",
   "value": [
    595000,
    662000,
    728000
   ],
   "value_label": "£595k–£728k",
   "value_kind": "GDV",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "High",
   "stage": "Validating",
   "deal_room": "deal-room/crowther.json",
   "auction_date": "2026-10-07",
   "date_checked": "2026-10-01",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19"
  },
  {
   "id": "KEM-025",
   "headline": "3-bed semi, New Addington",
   "area": "New Addington, Croydon, London",
   "outcode": "CR0",
   "region": "London",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed",
   "guide": [
    210000,
    210000
   ],
   "guide_label": "£210k+ guide",
   "value": [
    365000,
    400000,
    430000
   ],
   "value_label": "£365k-£430k",
   "value_kind": "GDV",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Medium",
   "auction_date": "2026-10-07",
   "stage": "Validating",
   "date_checked": "2026-09-26",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19"
  },
  {
   "id": "KEM-027",
   "pinned": true,
   "deal_room": "deal-room/horwood.json",
   "value_source": "Valuation by Cockrams Survey Ltd for the bridging lender · reported 28 Sep 2026",
   "headline": "Grade II listed house in a former manor estate",
   "area": "Buckinghamshire",
   "outcode": "MK17",
   "region": "England",
   "nation": "England",
   "type": "End-of-terrace house (Grade II listed)",
   "category": "Residential",
   "config": "4/5 bed",
   "guide": [
    450000,
    450000
   ],
   "guide_label": "Bought £450,000 · guide was £425,000+",
   "value": [
    950000,
    1200000,
    1200000
   ],
   "value_label": "£950k–£1.2m",
   "value_kind": "GDV",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "High",
   "auction_date": "2026-09-23",
   "stage": "Exchanged",
   "date_checked": "2026-09-28",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19"
  },
  {
   "id": "KEM-031",
   "headline": "Detached 1850s cottage, 119 sq m, with office/gym and garden room, Crays Hill — offer of £480k awaiting acceptance",
   "area": "Crays Hill, Billericay, Essex",
   "outcode": "CM11",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house (c.1850)",
   "category": "Residential",
   "config": "4 bed (two box rooms) · bathroom + en-suite WC · 2 receptions · kitchen/diner · garage · office/gym with WC · garden room with mezzanine",
   "guide": [
    480000,
    480000
   ],
   "guide_label": "Offer £480,000 · awaiting acceptance · guide was £445k+",
   "value": [
    650000,
    700000,
    770000
   ],
   "value_label": "£650k–£770k",
   "value_kind": "GDV",
   "tax": "SDLT_RES_STD",
   "confidence": "High",
   "auction_date": "2026-10-21",
   "stage": "Bid / Offer",
   "date_checked": "2026-10-16",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19",
   "value_source": "Director's view after light works, 16 Oct 2026: £650k / £700k / £770k · evidence beside it: Rightmove estimate £638,000 (3 Oct 2026, range £600k–£675k); sold £/sq m £432k–£518k for the house alone",
   "deal_room": "deal-room/gardiners.json"
  },
  {
   "id": "KEM-028",
   "headline": "4-bed semi with annexe, Harwich — offer £215k, resale £400k+",
   "area": "Harwich, Essex",
   "outcode": "CO12",
   "region": "England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed + 1-bed annexe + garden office",
   "guide": [
    190000,
    190000
   ],
   "guide_label": "£190k guide",
   "value": [
    400000,
    425000,
    440000
   ],
   "value_label": "£400k–£440k",
   "value_kind": "GDV",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "High",
   "auction_date": "2026-10-13",
   "deal_room": "deal-room/brookmans.json",
   "stage": "Validating",
   "date_checked": "2026-10-01",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19"
  },
  {
   "id": "KEM-032",
   "deal_room": "deal-room/hillway.json",
   "value_source": "Director's view of the house after turnaround, 16 Oct 2026: £600k / £660k / £750k · evidence beside it: Rightmove estimate £600,000 (range £525k–£675k, subsidence not reflected); 132 sq m × Woburn Sands £/sq m = £495k–£649k",
   "headline": "Detached 4-bed bungalow, 132 sq m, on a 0.13-acre plot, Woburn Sands — offer of £390k awaiting acceptance",
   "area": "Woburn Sands, Milton Keynes, Buckinghamshire",
   "outcode": "MK17",
   "region": "South East",
   "nation": "England",
   "type": "Detached bungalow",
   "category": "Residential",
   "config": "4 bed · 2 bath (bathroom + cloakroom) · lounge · dining room · kitchen · utility · garage 20'0 × 10'10 · gated driveway · 132 sq m · built 1935 · c.0.13-acre plot",
   "guide": [
    390000,
    390000
   ],
   "guide_label": "Offer £390,000 · awaiting acceptance",
   "value": [
    600000,
    660000,
    750000
   ],
   "value_label": "£600k–£750k",
   "value_kind": "GDV · after turnaround · development upside separate",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "High",
   "stage": "Bid / Offer",
   "date_checked": "2026-10-16",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-09-19"
  },
  {
   "id": "KEM-033",
   "deal_room": "deal-room/longitude.json",
   "value_source": "Director's view, 23 Oct 2026: £260k / £295k / £340k · evidence beside it: Flat 53 sold £298,000 (Sep 2020); Rightmove estimate £260,000 (range £210k–£310k, 5 Oct 2026); similar flats nearby £295,000 (range £240k–£350k); shared-ownership full values in the block £280,000–£350,000 (2026); Flat 58 in the block sold £182,650 (Apr 2024); no offers at the £110k–£160k guide (Oct 2026); legal pack read 23 Oct: lease to 2198 at a peppercorn, £10,490 of the seller's costs under the special conditions, Southern Housing's clause 3(19) certificate needed on every sale",
   "headline": "Two-bed first-floor flat, 71 sq m, a hundred yards from East Croydon station — purchase agreed at £165,000; completion 1 December",
   "area": "Addiscombe Grove, East Croydon",
   "outcode": "CR0",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed · 1 bath · open-plan kitchen/living · balcony · 71 sq m · first floor · built 2010 · leasehold to 2198 (extended 2023), peppercorn rent · East Croydon station 0.1 miles",
   "guide": [
    165000,
    165000
   ],
   "guide_label": "Purchase price £165,000 · sales memorandum issued · completion 1 December 2026 (subject to exchange)",
   "value": [
    260000,
    295000,
    340000
   ],
   "value_label": "£260k–£340k",
   "value_kind": "Resale value · director's view",
   "tax": "SDLT_RES_STD",
   "confidence": "Medium",
   "stage": "Bid / Offer",
   "date_checked": "2026-10-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-10-22"
  },
  {
   "id": "KEM-034",
   "deal_room": "deal-room/tharp.json",
   "value_source": "Director's view, 4 Nov 2026: £370k / £535k / £700k from Rightmove's estimate (£535,000) and range (£370k–£700k) for similar houses in CB7 · evidence beside it: marketed at a £410,000 guide and then offers over £375,000 without selling; the building's last three-bed sale £380,000 (Jul 2015) and last recorded sale in the postcode £650,000 (Feb 2017); three-bed houses nearby asking £221–£246 a sq ft; Kemek's reading of the local evidence £375k–£445k",
   "headline": "Three-bed house, 1,801 sq ft, in a Grade II* listed former stable block on a parkland estate near Newmarket — guide £250,000",
   "area": "Chippenham, near Newmarket, Cambridgeshire",
   "outcode": "CB7",
   "region": "East of England",
   "nation": "England",
   "type": "House (Grade II* listed)",
   "category": "Residential",
   "config": "3 bed · 2 bath + WC · living room · dining room · study · kitchen/breakfast room · 1,801 sq ft (167 sq m) · single garage · communal gardens · freehold · one of eight homes in the building",
   "guide": [
    250000,
    250000
   ],
   "guide_label": "Guide £250,000 · date to be confirmed",
   "value": [
    370000,
    535000,
    700000
   ],
   "value_label": "£370k–£700k",
   "value_kind": "Resale value · director's view",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "stage": "GO — Deal Room",
   "date_checked": "2026-11-04",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-04"
  },
  {
   "id": "KEM-035",
   "deal_room": "deal-room/mersea.json",
   "value_source": "Kemek's analytical range, 4 Nov 2026: £255k / £275k / £300k after a light refresh · evidence beside it: the house sold for £315,000 in February 2022; a three-bed period terrace on the same road is guided at £270,000–£280,000; terraced houses nearby (CO2) sold for £207,500–£290,000 in 2026, sizes unknown; the low case allows for a loft room without building regulations sign-off",
   "headline": "Victorian bay-fronted terrace on three floors, a short walk from Colchester city centre, sold empty by a lender — guide £180,000",
   "area": "Colchester, Essex",
   "outcode": "CO2",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bedrooms + loft room · 2 reception rooms (opened into one) · kitchen · bathroom with separate shower · about 92 sq m (Kemek estimate from the floor plan) · freehold · EPC C · no tenancies",
   "guide": [
    180000,
    180000
   ],
   "guide_label": "Guide £180,000 · closing 24 Nov 2026",
   "value": [
    255000,
    275000,
    300000
   ],
   "value_label": "£255k–£300k",
   "value_kind": "Resale value · analytical",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low–Medium",
   "stage": "Bid / Offer",
   "date_checked": "2026-11-04",
   "auction_date": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-04"
  },
  {
   "id": "KEM-036",
   "value_source": "Kemek's analytical range, 23 Nov 2026, after a light refresh: £250k / £270k / £290k · evidence: a terraced house on the same road sold for £275,000 (Feb 2025); terraced sales in a nearby ME2 postcode averaged £270,000 in the year to Sep 2025; sizes and condition not seen; not yet viewed",
   "headline": "Vacant three-bed mid-terrace house in Strood, Rochester — closing 25 Nov, guide £175,000+",
   "area": "Strood, Rochester, Kent",
   "outcode": "ME2",
   "region": "South East",
   "nation": "England",
   "type": "Mid-terrace house",
   "category": "Residential",
   "config": "3 bed · vacant",
   "guide": [
    175000,
    175000
   ],
   "guide_label": "£175k+ guide · closing 25 Nov 2026",
   "value": [
    250000,
    270000,
    290000
   ],
   "value_label": "£250k–£290k",
   "value_kind": "Resale value · analytical",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "auction_date": "2026-11-25",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-037",
   "value_source": "Kemek's analytical range, 23 Nov 2026, after refurbishment as a family house: £280k / £320k / £360k · evidence: PO5 terraced sales averaged £371,978 over the last year (all sizes); nearby houses sold for £260,000–£262,420 in May–June 2026, sizes unknown; the same house was offered at a £250,000+ guide earlier in 2026 and is back on the market; use as an HMO would need planning permission in Portsmouth (to confirm)",
   "headline": "Vacant five-bed mid-terrace house in Southsea — closing 1 Dec, guide £210,000+",
   "area": "Southsea, Portsmouth, Hampshire",
   "outcode": "PO5",
   "region": "South East",
   "nation": "England",
   "type": "Mid-terrace house",
   "category": "Residential",
   "config": "5 bed · vacant",
   "guide": [
    210000,
    210000
   ],
   "guide_label": "£210k+ guide · closing 1 Dec 2026",
   "value": [
    280000,
    320000,
    360000
   ],
   "value_label": "£280k–£360k",
   "value_kind": "Resale value · analytical",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "auction_date": "2026-12-01",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-038",
   "value_source": "Not yet assessed: the house type, condition and tenure are not yet seen · area evidence: DA1 terraced sales averaged £373,591 over the last year; three-bed terraces sold for £370,000–£427,000 in early 2026 · a guide this far below local sales usually means heavy works or a legal issue: read the legal pack first",
   "headline": "Three-bed house for refurbishment in Dartford — closing 25 Nov, guide £180,000+",
   "area": "Dartford, Kent",
   "outcode": "DA1",
   "region": "South East",
   "nation": "England",
   "type": "House (type to confirm)",
   "category": "Residential",
   "config": "3 bed · marketed as a refurbishment opportunity",
   "guide": [
    180000,
    180000
   ],
   "guide_label": "£180k+ guide · closing 25 Nov 2026",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — property details not yet seen",
   "value_kind": "Resale value (not yet assessed)",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "auction_date": "2026-11-25",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-039",
   "value_source": "Not yet assessed: the house type, condition and tenure are not yet seen · area evidence: three-bed terraced houses in SE18 sold for £465,000–£565,000 in Nov–Dec 2025; SE18 prices 2–4% below a year earlier · a guide this far below local sales usually means heavy works or a legal issue: read the legal pack first",
   "headline": "Three-bed house for refurbishment in Woolwich — closing 25 Nov, guide £220,000+",
   "area": "Woolwich, London",
   "outcode": "SE18",
   "region": "London",
   "nation": "England",
   "type": "House (type to confirm)",
   "category": "Residential",
   "config": "3 bed · marketed as a refurbishment opportunity",
   "guide": [
    220000,
    220000
   ],
   "guide_label": "£220k+ guide · closing 25 Nov 2026",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — property details not yet seen",
   "value_kind": "Resale value (not yet assessed)",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "auction_date": "2026-11-25",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-040",
   "value_source": "Not yet assessed: the house type, condition and tenure are not yet seen · area evidence: TW16 terraced sales averaged £467,819 over three years; the 2026 average is £478,461 from 13 sales · a guide this far below local sales usually means heavy works or a legal issue: read the legal pack first",
   "headline": "Three-bed house for refurbishment in Sunbury-on-Thames — closing 25 Nov, guide £225,000+",
   "area": "Sunbury-on-Thames, Surrey",
   "outcode": "TW16",
   "region": "South East",
   "nation": "England",
   "type": "House (type to confirm)",
   "category": "Residential",
   "config": "3 bed · marketed as a refurbishment opportunity",
   "guide": [
    225000,
    225000
   ],
   "guide_label": "£225k+ guide · closing 25 Nov 2026",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — property details not yet seen",
   "value_kind": "Resale value (not yet assessed)",
   "tax": "SDLT_RES_HIGHER",
   "confidence": "Low",
   "auction_date": "2026-11-25",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-041",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £480k / £530k / £580k · evidence: this house sold for £432,500 in Nov 2020 (146 sq m); a four-bed detached house on the same road sold for £415,000 in Sep 2021; renovated four-bed detached houses on the same road are asking £600,000–£650,000 (asking, not sold); prices locally about 8% lower than a year ago",
   "headline": "Four-bed detached house in Great Horkesley, Colchester — closing 9 Dec, guide £475,000",
   "area": "Great Horkesley, Colchester, Essex",
   "outcode": "CO6",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "4 bed · freehold · about 146 sq m",
   "guide": [
    475000,
    475000
   ],
   "guide_label": "£475,000 guide · closing 9 Dec 2026",
   "value": [
    480000,
    530000,
    580000
   ],
   "value_label": "£480k–£580k",
   "value_kind": "Resale value · analytical",
   "confidence": "Medium",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-042",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £100k / £112k / £125k · evidence: a two-bed ground-floor flat in the same postcode, with a garden and garage, went under offer at £115,000 asking · lease length not yet seen",
   "headline": "Two-bed flat in Clacton-on-Sea — guide £65,000",
   "area": "Clacton-on-Sea, Essex",
   "outcode": "CO15",
   "region": "East of England",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    65000,
    65000
   ],
   "guide_label": "£65,000 guide · closing date to confirm",
   "value": [
    100000,
    112000,
    125000
   ],
   "value_label": "£100k–£125k",
   "value_kind": "Resale value · analytical",
   "confidence": "Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-043",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £180k / £200k / £220k · evidence: a two-bed semi-detached bungalow in CO15 sold for £190,500 in Dec 2024; another two-bed semi-detached bungalow in CO15 went under offer at a £170,000 guide",
   "headline": "Two-bed semi-detached bungalow in Clacton-on-Sea — guide £140,000",
   "area": "Clacton-on-Sea, Essex",
   "outcode": "CO15",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached bungalow",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    140000,
    140000
   ],
   "guide_label": "£140,000 guide · closing date to confirm",
   "value": [
    180000,
    200000,
    220000
   ],
   "value_label": "£180k–£220k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-044",
   "value_source": "Not yet assessed: the lease length decides the value · evidence: a two-bed flat elsewhere in Romford with about 35 years left on its lease sold for £142,000 in Apr 2026; a £90,000 guide on a two-bed flat in this part of Romford usually means a short lease; read the legal pack first",
   "headline": "Two-bed flat in Romford — guide £90,000+",
   "area": "Gidea Park, Romford, London",
   "outcode": "RM2",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    90000,
    90000
   ],
   "guide_label": "£90,000+ guide · closing date to confirm",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — lease length needed",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-045",
   "value_source": "Not yet assessed: the lease, service charge and the building's fire-safety (EWS1) position are not yet seen · evidence: a two-bed, two-bath flat in the same development is asking offers over £250,000 with a long lease; a £100,000 guide suggests a short lease, a shared-ownership share or a building issue; read the legal pack first",
   "headline": "Two-bed flat in a gated development in Barking — guide £100,000+",
   "area": "Barking, London",
   "outcode": "IG11",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    100000,
    100000
   ],
   "guide_label": "£100,000+ guide · closing date to confirm",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — lease and building checks needed",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-046",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £320k / £350k / £380k · evidence: a one-bed flat in the same building sold for £378,000 in May 2025; this flat sold for £297,000 in Aug 2013; two-bed flats in the building are asking £450,000–£475,000 · the guide is well below the building's sales, so check the lease and the fire-safety (EWS1) position first",
   "headline": "One-bed flat in a modern block in Islington — guide £240,000+",
   "area": "Islington, London",
   "outcode": "N1",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "1 bed",
   "guide": [
    240000,
    240000
   ],
   "guide_label": "£240,000+ guide · closing date to confirm",
   "value": [
    320000,
    350000,
    380000
   ],
   "value_label": "£320k–£380k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-047",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £160k / £170k / £180k · evidence: two-bed flats in the same block sold for £170,000 (Mar 2025), £175,000 (Jun 2024) and £165,000 (Apr 2023) · check the lease and the reason for the low guide",
   "headline": "Two-bed apartment in Colchester — guide £105,000",
   "area": "Colchester, Essex",
   "outcode": "CO2",
   "region": "East of England",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    105000,
    105000
   ],
   "guide_label": "£105,000 guide · closing date to confirm",
   "value": [
    160000,
    170000,
    180000
   ],
   "value_label": "£160k–£180k",
   "value_kind": "Resale value · analytical",
   "confidence": "Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-048",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £155k / £170k / £185k · evidence: a two-bed maisonette nearby in Stanway is guided at £170,000 (asking, not sold) · lease not yet seen",
   "headline": "Two-bed maisonette in Stanway, Colchester — guide £140,000",
   "area": "Stanway, Colchester, Essex",
   "outcode": "CO3",
   "region": "East of England",
   "nation": "England",
   "type": "Maisonette",
   "category": "Residential",
   "config": "2 bed",
   "guide": [
    140000,
    140000
   ],
   "guide_label": "£140,000 guide · closing date to confirm",
   "value": [
    155000,
    170000,
    185000
   ],
   "value_label": "£155k–£185k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-049",
   "value_source": "Not yet assessed: bedrooms, tenure and any shared-ownership or cladding terms not yet seen · evidence in the same block: a flat sold for £187,500 in Sep 2023; open-market one-bed flats are asking about £175,000 and two-beds about £230,000 · a £90,000 guide is about half of that, so read the legal pack first",
   "headline": "Apartment in central Milton Keynes — guide £90,000 (one of two flats for sale in the block)",
   "area": "Campbell Park, Milton Keynes",
   "outcode": "MK9",
   "region": "South East",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "Apartment · bedrooms to confirm",
   "guide": [
    90000,
    90000
   ],
   "guide_label": "£90,000 guide · closing date to confirm",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — bedrooms and tenure needed",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-050",
   "value_source": "Not yet assessed: bedrooms, tenure and any shared-ownership or cladding terms not yet seen · evidence in the same block: a flat sold for £187,500 in Sep 2023; open-market one-bed flats are asking about £175,000 and two-beds about £230,000 · a £90,000 guide is about half of that, so read the legal pack first",
   "headline": "Apartment in central Milton Keynes — guide £90,000 (second of two flats for sale in the block)",
   "area": "Campbell Park, Milton Keynes",
   "outcode": "MK9",
   "region": "South East",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "Apartment · bedrooms to confirm",
   "guide": [
    90000,
    90000
   ],
   "guide_label": "£90,000 guide · closing date to confirm",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — bedrooms and tenure needed",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-051",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £420k / £470k / £520k · evidence: detached houses on the same road sold for £519,000 (Jul 2025), £527,500 (Mar 2025) and £625,000 (Jul 2025), but they may be larger; bedrooms not stated for this house · a £330,000 guide is well below them, so check size, condition and title first",
   "headline": "Detached house in Broughton, Milton Keynes — guide £330,000",
   "area": "Broughton, Milton Keynes",
   "outcode": "MK10",
   "region": "South East",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "Detached · bedrooms to confirm",
   "guide": [
    330000,
    330000
   ],
   "guide_label": "£330,000 guide · closing date to confirm",
   "value": [
    420000,
    470000,
    520000
   ],
   "value_label": "£420k–£520k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-052",
   "deal_room": "deal-room/kem-052.json",
   "value_source": "Not yet assessed: Kemek's desktop valuation to follow · evidence so far: a terraced house on the same street sold for £235,000 in Apr 2021; a three-bed terraced house on the same street was offered at a £190,000 guide (asking, date unclear); terraced sales in the wider area averaged £267,093 over the last year · listed as vacant, though the photographs show the house lived in · the guide is about a third of local prices, so the legal pack must explain why (the construction type, the title or the condition) before any figure is relied on",
   "headline": "Vacant three-bed mid-terrace house with two receptions and gardens in Colchester — closing 9 Dec, guide £90,000+",
   "area": "Colchester, Essex",
   "outcode": "CO4",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · 2 receptions · bathroom + separate WC · front and rear gardens · freehold · vacant (listed)",
   "guide": [
    90000,
    90000
   ],
   "guide_label": "£90,000+ guide · closing 9 Dec 2026",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — desktop valuation to follow",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "GO — Deal Room",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-053",
   "value_source": "Director's view, 23 Nov 2026: £355k conservative / £365k base / £375k high (base is the midpoint) · portal estimates beside it: Zoopla £342,000 (range £308k–£376k; medium confidence) and Rightmove £355,000 (range £300k–£410k; 21 Nov 2026), both automated and assuming vacant possession · evidence beside it: three-bed terraced houses in the same postcode sold for £305,000 (Apr 2026) and £365,000 (Jan 2025); a two-bed in the same postcode sold for £329,000 (Aug 2018); Kemek's reading of the local evidence £280k–£320k · about 65 sq m · let at £1,450 a month (£17,400 a year), so vacant possession is not immediate and a buyer taking on the tenancy may pay less",
   "headline": "Freehold two-bed house in Rainham, let at £1,450 a month — guide £200,000+",
   "area": "Rainham, London",
   "outcode": "RM13",
   "region": "London",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · about 65 sq m · freehold · let at £1,450 a month",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000+ guide · closing 17 Dec 2026",
   "value": [
    355000,
    365000,
    375000
   ],
   "value_label": "£355k–£375k",
   "value_kind": "Resale value · director's view",
   "confidence": "Low",
   "auction_date": "2026-12-17",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-054",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £350k / £385k / £420k · evidence: flats in the same postcode sold for £456,000 (Nov 2025) and £475,000 (May 2026), bedroom counts not stated · lease length not yet seen; availability to confirm",
   "headline": "Vacant one-bed second-floor flat in Kilburn — guide £275,000+",
   "area": "Kilburn, London",
   "outcode": "NW6",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "1 bed · second floor · leasehold · vacant",
   "guide": [
    275000,
    275000
   ],
   "guide_label": "£275,000+ guide · availability to confirm",
   "value": [
    350000,
    385000,
    420000
   ],
   "value_label": "£350k–£420k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-055",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £260k / £280k / £300k · evidence: one-bed flats in the same development sold for £245,000 (Oct 2023) and £213,000 (Feb 2023); a two-bed in the development let at £1,650 a month · let at £1,650 a month (£19,800 a year); availability to confirm",
   "headline": "Two-bed first-floor flat in Mitcham, let at £19,800 a year — guide £190,000+",
   "area": "Mitcham, London",
   "outcode": "CR4",
   "region": "London",
   "nation": "England",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed · first floor · long leasehold · let at £1,650 a month",
   "guide": [
    190000,
    190000
   ],
   "guide_label": "£190,000+ guide · availability to confirm",
   "value": [
    260000,
    280000,
    300000
   ],
   "value_label": "£260k–£300k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-056",
   "value_source": "Not yet assessed: the guide is not yet published · evidence: this Grade II listed riverside house last sold for £875,000 in June 2007",
   "headline": "Grade II listed four-bed Georgian riverside house in Chiswick — guide not yet published",
   "area": "Chiswick, London",
   "outcode": "W4",
   "region": "London",
   "nation": "England",
   "type": "Terraced house (Grade II listed)",
   "category": "Residential",
   "config": "4 bed · Georgian · riverside",
   "guide": [
    0,
    0
   ],
   "guide_label": "Guide not yet published",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — guide not yet published",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-057",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £400k / £440k / £480k · evidence: a three-bed terraced house in Dartington sold for £525,000 (Mar 2025) and a three-bed detached barn conversion for £685,000 (Sep 2025); Dartington prices about 9% lower than a year earlier · condition not yet seen",
   "headline": "Three-bed house with garage near Dartington, Totnes — guide £350,000–£360,000",
   "area": "Dartington, Totnes, Devon",
   "outcode": "TQ9",
   "region": "South West",
   "nation": "England",
   "type": "House",
   "category": "Residential",
   "config": "3 bed · garage",
   "guide": [
    350000,
    360000
   ],
   "guide_label": "£350,000–£360,000 guide",
   "value": [
    400000,
    440000,
    480000
   ],
   "value_label": "£400k–£480k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-058",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £520k / £560k / £600k · evidence: a six-bed terraced house on the same road sold for £790,000 (Sep 2025); a flat on the same road sold for £290,000 (May 2024) · two self-contained two-bed flats, vacant; check the titles and leases if they are to be sold separately",
   "headline": "Freehold house arranged as two vacant two-bed flats in Ilford — guide £425,000",
   "area": "Ilford, London",
   "outcode": "IG1",
   "region": "London",
   "nation": "England",
   "type": "Terraced house arranged as two flats",
   "category": "Residential",
   "config": "2 × 2-bed self-contained flats · freehold · vacant",
   "guide": [
    425000,
    425000
   ],
   "guide_label": "£425,000 guide",
   "value": [
    520000,
    560000,
    600000
   ],
   "value_label": "£520k–£600k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-059",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £850k / £950k / £1.05m · evidence: this house was marketed at £1,295,000 and then £1,050,000 (asking prices) without completing · Grade II listed; refurbishment needs listed building consent",
   "headline": "Grade II listed six-bed former rectory with mature gardens in Brighstone, Isle of Wight — guide £775,000",
   "area": "Brighstone, Isle of Wight",
   "outcode": "PO30",
   "region": "South East",
   "nation": "England",
   "type": "Former rectory (Grade II listed)",
   "category": "Residential",
   "config": "6 bed · mature gardens · scope for refurbishment",
   "guide": [
    775000,
    775000
   ],
   "guide_label": "£775,000 guide",
   "value": [
    850000,
    950000,
    1050000
   ],
   "value_label": "£850k–£1.05m",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-060",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £540k / £590k / £640k · evidence: this cottage sold for £480,800 in May 2013; a ground-floor two-bed on the same road is under offer at £550,000 asking; a two-bed maisonette on the road is asking £800,000 · tenure not yet confirmed",
   "headline": "Vacant two-bed cottage with private garden in Acton's Poets' Corner — guide £550,000",
   "area": "Acton, London",
   "outcode": "W3",
   "region": "London",
   "nation": "England",
   "type": "Cottage",
   "category": "Residential",
   "config": "2 bed · private garden · vacant",
   "guide": [
    550000,
    550000
   ],
   "guide_label": "£550,000 guide",
   "value": [
    540000,
    590000,
    640000
   ],
   "value_label": "£540k–£640k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-061",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £520k / £575k / £630k · evidence: this house is recorded as selling for £635,000 in Mar 2022; Appleshaw sales averaged £642,167 over the last year · the guide is well below its last sale, so check the condition and the thatched roof first",
   "headline": "Freehold three-bed house with a large garden in Appleshaw, Andover — guide £390,000–£410,000",
   "area": "Appleshaw, Andover, Hampshire",
   "outcode": "SP11",
   "region": "South East",
   "nation": "England",
   "type": "House",
   "category": "Residential",
   "config": "3 bed · freehold · large garden",
   "guide": [
    390000,
    410000
   ],
   "guide_label": "£390,000–£410,000 guide",
   "value": [
    520000,
    575000,
    630000
   ],
   "value_label": "£520k–£630k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-062",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £480k / £530k / £580k · evidence: in the same postcode a terraced cottage sold for £375,000 (Jan 2025) and detached houses for £522,500 (Mar 2022) and £850,000 (Oct 2022) · development potential is subject to planning",
   "headline": "Freehold detached house on just over half an acre near Much Wenlock — guide £420,000",
   "area": "Easthope, Much Wenlock, Shropshire",
   "outcode": "TF13",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · freehold · just over ½ acre · development potential subject to planning",
   "guide": [
    420000,
    420000
   ],
   "guide_label": "£420,000 guide",
   "value": [
    480000,
    530000,
    580000
   ],
   "value_label": "£480k–£580k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-063",
   "value_source": "Director's view, 23 Nov 2026: end value £361k for the building after a light refurbishment of about £8,000 · three bedrooms in all, arranged as a one-bed ground-floor flat and a two-bed flat on the floors above, about 1,955 sq ft; freehold, vacant · evidence beside it: semi-detached houses in the same postcode sold for £255,000 (May 2019) and £356,250 (Aug 2017); no recent sales on the road; sales on the road average about £2,668 per sq m; Kemek's reading as two flats £240k–£290k",
   "headline": "Semi-detached building arranged as two vacant flats, with parking and garden, in Erdington, Birmingham — closing 10 Dec, guide £175,000–£200,000",
   "area": "Erdington, Birmingham",
   "outcode": "B24",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached building arranged as two flats",
   "category": "Residential",
   "config": "3 bed in all: 1-bed ground-floor flat + 2-bed flat above · about 1,955 sq ft · parking for two · large garden · freehold · vacant",
   "guide": [
    205000,
    205000
   ],
   "guide_label": "Modelled at £205,000 (director's purchase price) · guide £175,000–£200,000 · closing 10 Dec 2026",
   "value": [
    361000,
    361000,
    361000
   ],
   "value_label": "£361k",
   "value_kind": "End value after light refurbishment · director's view",
   "confidence": "Low",
   "auction_date": "2026-12-10",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "overrides": {
    "refurb": 8000,
    "auction_fee": 1950,
    "_note": "Refurbishment: director's light refurbishment estimate, 23 Nov 2026. Buyer's fee: £1,950 including VAT, from the sale terms."
   },
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "overrides"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-064",
   "value_source": "Not yet assessed: the guide is not yet published · evidence on the same street: a one-bed terraced house sold for £160,000 in 2014 (unconfirmed); two-bed terraced houses sold for £225,000 (Mar 2020) and £299,125 (Mar 2023)",
   "headline": "Vacant one-bed end-of-terrace house with garden in Hollingbourne, Maidstone — guide not yet published",
   "area": "Hollingbourne, Maidstone, Kent",
   "outcode": "ME17",
   "region": "South East",
   "nation": "England",
   "type": "End-of-terrace house",
   "category": "Residential",
   "config": "1 bed · garden · vacant",
   "guide": [
    0,
    0
   ],
   "guide_label": "Guide not yet published",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — guide not yet published",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-065",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £50k / £56k / £62k · evidence: terraced houses in the same postcode sold for £60,000 (Jul 2024, a larger house) and £70,000 (Sep 2022); sales on the street averaged about £60,000 over the last year, and recent sales average about £895 per sq m (this house is about 57 sq m) · a two-bed terrace on the same street was advertised to let at £625 a month (Nov 2025) · the second bedroom is a box room; occupancy to confirm",
   "headline": "Two-bed mid-terrace house in Darlington — closing 15 Dec, guide £39,500",
   "area": "Darlington, County Durham",
   "outcode": "DL3",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · freehold · EPC D",
   "guide": [
    39500,
    39500
   ],
   "guide_label": "£39,500 guide · closing 15 Dec 2026",
   "value": [
    50000,
    56000,
    62000
   ],
   "value_label": "£50k–£62k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-15",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-066",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £80k / £92k / £105k · evidence: two-bed terraced houses in the same postcode sold for £75,100 (Oct 2025), £85,000 (May 2023) and £99,000 (May 2023); four-bed terraced houses in the same postcode sold for £135,000 (Dec 2022) and £155,000 (Jun 2025) · about 79 sq m with two receptions; the bathroom is on the ground floor and the third bedroom is small · occupancy to confirm",
   "headline": "Three-bed mid-terrace house with two receptions and a rear garden in Darlington — closing 15 Dec, guide £75,000",
   "area": "Darlington, County Durham",
   "outcode": "DL3",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2/3 bed · 2 receptions · rear garden · freehold · EPC D",
   "guide": [
    75000,
    75000
   ],
   "guide_label": "£75,000 guide · closing 15 Dec 2026",
   "value": [
    80000,
    92000,
    105000
   ],
   "value_label": "£80k–£105k",
   "value_kind": "Resale value · analytical",
   "confidence": "Medium",
   "auction_date": "2026-12-15",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-067",
   "value_source": "Kemek's analytical range, 23 Nov 2026, for the existing house only, with vacant possession: £85k / £95k / £110k · evidence: a semi-detached house on the same road sold for £90,000 (Nov 2024); sales on the road averaged £78,250 over the last year, about 14% below the 2019 peak · needs modernisation · planning permission for a three-bed house on the adjoining land is reported but not yet checked against the council register; that upside is not counted until the approved plans, build cost and the value of a new house are checked (where semis sell for about £90,000, building a new house may leave little margin)",
   "headline": "Three-bed semi on a corner plot with reported planning permission for a second house, Darlington — closing 24 Nov, guide £88,000–£108,000",
   "area": "Darlington, County Durham",
   "outcode": "DL1",
   "region": "North East",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · corner plot · adjoining land with reported planning for a 3-bed house · freehold · EPC C",
   "guide": [
    88000,
    108000
   ],
   "guide_label": "£88,000–£108,000 guide · closing 24 Nov 2026",
   "value": [
    85000,
    95000,
    110000
   ],
   "value_label": "£85k–£110k",
   "value_kind": "Resale value · analytical · plot upside separate",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-24",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-068",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £140k / £160k / £180k (low as it stands, high after modernisation) · evidence: houses on the same lane sold for £120,000 (May 2021), £135,000 (Jan 2020) and £100,000 (Nov 2018), and a detached house on the lane sold for £275,000 (Dec 2022); no sales on the lane since 2022 · three double bedrooms, open-plan lounge, kitchen/diner, garage with an office room, driveway, front and rear gardens · needs modernisation; occupancy to confirm",
   "headline": "Three-bed end-of-terrace cottage with garage, driveway and gardens near Biddulph, Staffordshire — closing 12 Jan, guide £120,000–£150,000",
   "area": "Biddulph, Staffordshire",
   "outcode": "ST8",
   "region": "West Midlands",
   "nation": "England",
   "type": "End-of-terrace cottage",
   "category": "Residential",
   "config": "3 double bedrooms · garage with office room · driveway · front and rear gardens · freehold · EPC D",
   "guide": [
    120000,
    150000
   ],
   "guide_label": "£120,000–£150,000 guide · closing 12 Jan 2027",
   "value": [
    140000,
    160000,
    180000
   ],
   "value_label": "£140k–£180k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2027-01-12",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-069",
   "value_source": "Kemek's analytical range, 23 Nov 2026, as a let investment: £280k / £310k / £340k · evidence: listed rents are £34,860 a year for the five rooms plus £715 a month for the studio, up to £43,440 a year in all (to check against the tenancy agreements), about 12–17% of the guide before bills, management and empty periods; houses on the same road sold for £150,000 and £320,000 (both 2021), and sales on the road average about £2,214 per sq m · the HMO licence runs to May 2027 and is not transferable, so a buyer must apply for a new one; the planning status of the HMO use needs checking (Coventry brought in an Article 4 direction for small HMOs in Sep 2023)",
   "headline": "Two adjoining terraced houses in Coventry let as five en-suite rooms and a studio — closing 15 Dec, guide £260,000–£280,000",
   "area": "Lower Stoke, Coventry",
   "outcode": "CV2",
   "region": "West Midlands",
   "nation": "England",
   "type": "Two terraced houses (HMO and studio)",
   "category": "Residential",
   "config": "5 en-suite rooms + studio · let · HMO licence to May 2027 · freehold · EPC C",
   "guide": [
    260000,
    280000
   ],
   "guide_label": "£260,000–£280,000 guide · closing 15 Dec 2026",
   "value": [
    280000,
    310000,
    340000
   ],
   "value_label": "£280k–£340k",
   "value_kind": "Resale value · analytical · let investment",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-15",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-070",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession and assuming standard construction: £85k / £100k / £115k · evidence: three-bed semi-detached houses in the same postcode sold for £105,000 (Sep 2024), £121,800 (Jan 2024) and £130,000 (Jul 2023); a two-bed semi in the same postcode sold for £76,968 (Feb 2025) · reported as vacant and needing cosmetic work, EPC E · the guide is about two-thirds of recent three-bed sales, so the construction type and condition need checking before relying on this range",
   "headline": "Three-bed semi-detached house in Kelloe, County Durham — closing 24 Nov, guide £65,000",
   "area": "Kelloe, County Durham",
   "outcode": "DH6",
   "region": "North East",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · ground-floor WC · freehold · vacant (reported) · EPC E",
   "guide": [
    65000,
    65000
   ],
   "guide_label": "£65,000 guide · closing 24 Nov 2026",
   "value": [
    85000,
    100000,
    115000
   ],
   "value_label": "£85k–£115k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-11-24",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-071",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £210k / £240k / £270k · evidence: a three-bed terraced house in the village sold for £265,000 (Mar 2026); village sales averaged about £255,000 over the last year, about 19% below the 2022 peak; terraced houses in the wider postcode district averaged about £204,000; half of recent sales in the postcode sector were between £206 and £300 per sq ft · floor area not yet known, and no parking is mentioned · holiday letting is subject to any consents and to the title, so check the legal pack",
   "headline": "Three-bed stone coach house with courtyard in the centre of Rothbury, Northumberland — closing 24 Nov, guide £177,000",
   "area": "Rothbury, Northumberland",
   "outcode": "NE65",
   "region": "North East",
   "nation": "England",
   "type": "Converted coach house",
   "category": "Residential",
   "config": "3 bed · en-suite + family bathroom · log burner · rear courtyard · freehold · EPC C",
   "guide": [
    177000,
    177000
   ],
   "guide_label": "£177,000 guide · closing 24 Nov 2026",
   "value": [
    210000,
    240000,
    270000
   ],
   "value_label": "£210k–£270k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-11-24",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-072",
   "value_source": "Director's view, 23 Nov 2026: £80k / £89k / £98k from Zoopla's automated estimate for the house (£89,000; range £80k–£98k; Zoopla rates it medium confidence) · evidence beside it: houses in the same postcode sold for £90,000 (Jun 2024) and £71,500 (Mar 2023), and another for about £64,000–£74,000 (early 2023; records differ); Kemek's reading of the local evidence £65k–£85k · reported in good condition and ready to let · tenure not stated, so check the legal pack for a lease; occupancy to confirm",
   "headline": "Two-bed terraced house in Peterlee, County Durham, presented ready to let — closing 24 Nov, guide £55,000",
   "area": "Peterlee, County Durham",
   "outcode": "SR8",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · good condition (reported) · tenure to confirm",
   "guide": [
    55000,
    55000
   ],
   "guide_label": "£55,000 guide · closing 24 Nov 2026",
   "value": [
    80000,
    89000,
    98000
   ],
   "value_label": "£80k–£98k",
   "value_kind": "Resale value · director's view",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-24",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-073",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £310k / £340k / £370k · evidence: one-bed flats in the same building sold for about £375,000–£378,000 (2023–2025) and another flat in the building for £362,000 (Jun 2025); two-bed flats in the building sold for £442,500 (Jan 2025) and £475,000 (Jan 2022) · lower ground floor with a rear yard, which usually sells for less than the floors above · leasehold, reported as a 125-year lease with about 106 years left (to confirm) · the guide is about two-thirds of recent one-bed sales in the building, so check the lease, service charge, condition and the building's fire-safety paperwork in the legal pack before relying on this range",
   "headline": "Vacant one-bed lower-ground-floor flat with a rear yard in Islington — closing 25 Nov, guide £240,000+",
   "area": "Islington, London",
   "outcode": "N1",
   "region": "London",
   "nation": "England",
   "type": "Flat (lower ground floor)",
   "category": "Residential",
   "config": "1 bed · lower ground floor · rear yard · leasehold (about 106 years left, reported) · vacant",
   "guide": [
    240000,
    240000
   ],
   "guide_label": "£240,000+ guide · closing 25 Nov 2026",
   "value": [
    310000,
    340000,
    370000
   ],
   "value_label": "£310k–£370k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-25",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-074",
   "value_source": "Not yet assessed: last used as a care home for up to nine adults, whose care registration ended in January 2022, so the value depends on its permitted use. Using it again for care stays within its current use; using it as a house, flats or a shared house would need planning permission. Desktop valuation to follow · evidence so far: detached houses on the same road sold for £675,000 (5-bed, about 202 sq m, Jun 2024) and £800,000 (5-bed, about 252 sq m, Dec 2020); detached houses across the town averaged about £383,000 over the last year · director's refurbishment estimate £25,000; the photographs show damaged ceilings, a stripped kitchen and worn floors throughout",
   "headline": "Ten-bedroom detached former care home with parking in Brightlingsea, Essex — closing 9 Dec, guide £400,000–£450,000",
   "area": "Brightlingsea, Essex",
   "outcode": "CO7",
   "region": "East of England",
   "nation": "England",
   "type": "Detached former care home",
   "category": "Residential",
   "config": "10 bed · detached · forecourt parking · freehold · empty (care home until 2022)",
   "guide": [
    400000,
    450000
   ],
   "guide_label": "£400,000–£450,000 guide · closing 9 Dec 2026",
   "value": [
    0,
    0,
    0
   ],
   "value_label": "NOT ASSESSED — use and planning to confirm",
   "value_kind": "Resale value (not yet assessed)",
   "confidence": "Low",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "overrides": {
    "refurb": 25000,
    "_note": "Director's refurbishment estimate, 23 Nov 2026"
   },
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "overrides"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-075",
   "value_source": "Director's view, 23 Nov 2026: £573k from Zoopla's estimate for the flat (another flat in the same building carries the same estimate) · evidence beside it: two-bed flats in the same development sold for £575,000 (Dec 2025) and £450,000 (Feb 2025); a two-bed in the same building is offered at over £525,000, and another sold for £580,000 in Feb 2017; flats across the postcode district averaged about £440,700 over the last year; Kemek's reading of the local evidence £500k–£575k · occupancy, factor's charges and the Home Report to check in the legal pack · a company buyer pays the 8% Additional Dwelling Supplement on top of LBTT",
   "headline": "Two-bed flat in a prime development by the Meadows, Edinburgh — closing 26 Nov, guide £475,000",
   "area": "Lauriston, Edinburgh",
   "outcode": "EH3",
   "region": "Scotland",
   "nation": "Scotland",
   "type": "Flat",
   "category": "Residential",
   "config": "2 bed · bathroom, shower room and cloakroom · open-plan living, dining and kitchen with floor-to-ceiling windows · freehold (outright ownership) · occupancy to confirm",
   "guide": [
    475000,
    475000
   ],
   "guide_label": "£475,000 guide · closing 26 Nov 2026",
   "value": [
    573000,
    573000,
    573000
   ],
   "value_label": "£573k",
   "value_kind": "Resale value · director's view",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-26",
   "tax": "LBTT_RES_ADS",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "photos": [
    {
     "src": "assets/deals/kem-075/01-exterior.jpg",
     "alt": "Building exterior"
    },
    {
     "src": "assets/deals/kem-075/02-living-dining.jpg",
     "alt": "Living and dining room with floor-to-ceiling windows"
    },
    {
     "src": "assets/deals/kem-075/03-living-dining-kitchen.jpg",
     "alt": "Living and dining room, open to the kitchen"
    },
    {
     "src": "assets/deals/kem-075/04-open-plan.jpg",
     "alt": "Open-plan kitchen, living and dining area with views over the trees"
    },
    {
     "src": "assets/deals/kem-075/05-kitchen.jpg",
     "alt": "Kitchen with integrated appliances"
    },
    {
     "src": "assets/deals/kem-075/06-main-bedroom.jpg",
     "alt": "Main bedroom"
    },
    {
     "src": "assets/deals/kem-075/07-main-bedroom-window.jpg",
     "alt": "Main bedroom with floor-to-ceiling window"
    },
    {
     "src": "assets/deals/kem-075/08-bathroom.jpg",
     "alt": "Bathroom with bath and shower screen"
    },
    {
     "src": "assets/deals/kem-075/09-shower-room.jpg",
     "alt": "Shower room"
    },
    {
     "src": "assets/deals/kem-075/10-second-bedroom.jpg",
     "alt": "Second bedroom"
    },
    {
     "src": "assets/deals/kem-075/11-second-bedroom-window.jpg",
     "alt": "Second bedroom with floor-to-ceiling window"
    },
    {
     "src": "assets/deals/kem-075/12-second-bedroom-wardrobe.jpg",
     "alt": "Second bedroom with fitted wardrobe"
    },
    {
     "src": "assets/deals/kem-075/13-cloakroom.jpg",
     "alt": "Cloakroom with WC"
    },
    {
     "src": "assets/deals/kem-075/14-cloakroom-basin.jpg",
     "alt": "Cloakroom basin"
    },
    {
     "src": "assets/deals/kem-075/15-entrance-hall.jpg",
     "alt": "Communal entrance hall"
    }
   ],
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "photos"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-076",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £270k / £320k / £370k (low as it stands, high after modernisation) · evidence: houses on the same street sold for £225,000 (a semi, Sep 2025), £317,500 (Sep 2019) and £283,000 (Jun 2018), and a larger listed house for £460,000 (Dec 2022); sales in the postcode averaged about £390,700 across 16 sales, from flats to large riverside houses; across the town, prices averaged about £332,000–£337,000 over the last year, and semis sold for £300,000 (Jan 2026) and £400,000 (Feb 2026) · reported as vacant; needs full modernisation (dated kitchen and bathroom, textured ceilings, worn floors) · period timber-clad house in a conservation area, close to the river, so the condition of the timber and the flood risk need a survey and searches · the guide is a little over half of this range, so the legal pack must explain why before this range is relied on · director's desktop valuation to follow",
   "headline": "Three-bed period weatherboarded cottage in Wivenhoe old town, Essex — closing 9 Dec, guide £180,000",
   "area": "Wivenhoe, Essex",
   "outcode": "CO7",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house (period, weatherboarded)",
   "category": "Residential",
   "config": "3 bed · through lounge and dining room with fireplace · kitchen · bathroom · courtyard garden · freehold · vacant (reported) · needs modernisation",
   "guide": [
    180000,
    180000
   ],
   "guide_label": "£180,000 guide · closing 9 Dec 2026",
   "value": [
    270000,
    320000,
    370000
   ],
   "value_label": "£270k–£370k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-077",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £420k / £470k / £520k · evidence: the seller's Home Report valuation is reported at about £575,000 (to confirm from the Home Report); the house has been on the market since at least September 2026, first at offers over £575,000 and then twice at a £475,000 guide, without selling; it last sold for £328,800 (Jan 2023) before a renovation; a smaller semi on the same street sold for £279,000 (Sep 2024); semi-detached houses in the area averaged about £297,000 over the last year · seven bedrooms and four or five bathrooms (listings differ) · used as a guest house before 2023, so confirm its lawful use as a single house; letting it as a shared house would need an HMO licence · a company buyer pays the 8% Additional Dwelling Supplement on top of LBTT",
   "headline": "Seven-bed renovated granite Victorian semi with parking, Aberdeen — closing 17 Dec, guide £450,000",
   "area": "Aberdeen",
   "outcode": "AB11",
   "region": "Scotland",
   "nation": "Scotland",
   "type": "Semi-detached house (granite, Victorian)",
   "category": "Residential",
   "config": "7 bed · 4–5 bathrooms (listings differ) · lounge with wood burner · kitchen with island and dining area · family room with wood burner · cloakroom · utility · off-road parking · freehold (outright ownership)",
   "guide": [
    450000,
    450000
   ],
   "guide_label": "£450,000 guide · closing 17 Dec 2026",
   "value": [
    420000,
    470000,
    520000
   ],
   "value_label": "£420k–£520k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-17",
   "tax": "LBTT_RES_ADS",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "photos": [
    {
     "src": "assets/deals/kem-077/01-front.jpg",
     "alt": "Front: granite semi-detached villa with bay windows and off-road parking"
    },
    {
     "src": "assets/deals/kem-077/02-lounge.jpg",
     "alt": "Lounge with bay window, panelling and a wood burner"
    },
    {
     "src": "assets/deals/kem-077/03-lounge-fireplace.jpg",
     "alt": "Lounge: fireplace with wood burner and alcove shelving"
    },
    {
     "src": "assets/deals/kem-077/04-kitchen.jpg",
     "alt": "Kitchen with island, open to the dining area"
    },
    {
     "src": "assets/deals/kem-077/05-dining.jpg",
     "alt": "Dining area with bay window"
    },
    {
     "src": "assets/deals/kem-077/06-family-room.jpg",
     "alt": "Family room with wood burner"
    },
    {
     "src": "assets/deals/kem-077/07-hall.jpg",
     "alt": "Entrance hall with original tiled floor"
    },
    {
     "src": "assets/deals/kem-077/08-cloakroom.jpg",
     "alt": "Cloakroom"
    },
    {
     "src": "assets/deals/kem-077/09-utility.jpg",
     "alt": "Utility room"
    }
   ],
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "photos"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-078",
   "value_source": "Kemek's analytical range, 23 Nov 2026, with vacant possession: £170k / £190k / £210k · evidence: this flat sold for £210,000 (Aug 2023), £165,000 (2021) and about £114,600 (2018); flats in the same development sold for £202,500 (Aug 2024), £185,000 (Sep 2023) and £215,000 (Aug 2022), and a two-bed for £170,000; another two-bed in the development was offered at a £145,000 guide against a reported Home Report valuation of £180,000 · two-bed flats nearby are advertised to let at about £1,075–£1,395 a month · the guide is about £61,000 below this flat's 2023 price, so check the Home Report, the factor's charges, the building's external-wall (cladding) paperwork and occupancy in the legal pack · a company buyer pays the 8% Additional Dwelling Supplement on top of LBTT",
   "headline": "Two-bed riverside flat with balcony and river views near Glasgow city centre — closing 26 Nov, guide £149,000",
   "area": "Glasgow (south bank of the Clyde)",
   "outcode": "G5",
   "region": "Scotland",
   "nation": "Scotland",
   "type": "Flat (purpose-built)",
   "category": "Residential",
   "config": "2 bed · balcony · river views · lounge with dining area · kitchen · freehold (outright ownership)",
   "guide": [
    149000,
    149000
   ],
   "guide_label": "£149,000 guide · closing 26 Nov 2026",
   "value": [
    170000,
    190000,
    210000
   ],
   "value_label": "£170k–£210k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-26",
   "tax": "LBTT_RES_ADS",
   "stage": "Screening",
   "date_checked": "2026-11-23",
   "photos": [
    {
     "src": "assets/deals/kem-078/01-living-room.jpg",
     "alt": "Living room with balcony doors and river views"
    }
   ],
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "photos"
   ],
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-079",
   "value_source": "Director's view, 24 Nov 2026: £188k / £198k / £208k from Zoopla's estimate for the house (£198,000; range £188k–£208k; Zoopla rates it high confidence) · evidence beside it: houses on the same street sold for £180,000 (May 2025), £165,000 (Sep 2025), £160,000 (Jan 2025) and £156,000 (Feb 2024); a detached house nearby sold for £196,000 (Mar 2026), and detached houses across the village averaged about £230,000–£237,000 over the last year; Kemek's reading of the local evidence £170k–£195k · Zoopla's rental estimate £1,100 a month (range £1,000–£1,150), about 10.4% a year gross of the guide · described as well maintained; previously marketed through an estate agent · tenure and occupancy to confirm in the legal pack",
   "headline": "Three-bed detached house in Sacriston, near Durham — closing 24 Nov, guide £127,000",
   "area": "Sacriston, County Durham",
   "outcode": "DH7",
   "region": "North East",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · front garden · well maintained (reported) · tenure to confirm",
   "guide": [
    127000,
    127000
   ],
   "guide_label": "£127,000 guide · closing 24 Nov 2026",
   "value": [
    188000,
    198000,
    208000
   ],
   "value_label": "£188k–£208k",
   "value_kind": "Resale value · director's view",
   "confidence": "Low–Medium",
   "auction_date": "2026-11-24",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "photos": [
    {
     "src": "assets/deals/kem-079/01-front.jpg",
     "alt": "Front: detached house with lawned front garden"
    }
   ],
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "photos"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-080",
   "value_source": "Kemek's analytical range, 24 Nov 2026, after the new roof and renovation, with vacant possession: £300k / £335k / £370k · evidence: houses on the same street sold for £308,000 (Jun 2025), £270,000 (Jun 2024) and £265,000 (Dec 2023), and recent sales on the street average about £2,753 per sq m · a five-bedroom end-of-terrace house in a Grade II listed terrace of about 1820; the roof has to be replaced in slate under the listing, and works need listed building consent · floor area, condition and occupancy to confirm in the legal pack · the guide is about 40% below the mid value, before the roof and renovation costs",
   "headline": "Five-bed Grade II listed period house needing a new roof in Huntingdon, Cambridgeshire — closing 9 Dec, guide £200,000",
   "area": "Huntingdon, Cambridgeshire",
   "outcode": "PE29",
   "region": "East of England",
   "nation": "England",
   "type": "End-of-terrace house (Grade II listed, about 1820)",
   "category": "Residential",
   "config": "5 bed · Grade II listed · new slate roof needed · needs renovation · freehold · fast trains to London",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000 guide · closing 9 Dec 2026",
   "value": [
    300000,
    335000,
    370000
   ],
   "value_label": "£300k–£370k",
   "value_kind": "Resale value · analytical · after roof and renovation",
   "confidence": "Low",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "overrides": {
    "auction_fee": 2400,
    "_note": "Buyer's fees £2,400 including VAT (£1,200 + £1,200), from the sale terms."
   },
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date",
    "overrides"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-081",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £215k / £240k / £260k · evidence: terraced houses in the same postcode sold for £218,000 (two-bed, Feb 2025), £238,500 (Apr 2024), £255,000 (May 2023), £260,000 (Dec 2022) and £253,000 (Aug 2022), and a house next door sold for £295,000 (Nov 2024) · bedrooms, condition, tenure and occupancy to confirm in the legal pack · the guide is about 33% below the mid value",
   "headline": "Terraced house in Kings Norton, Birmingham — closing 1 Dec, guide £160,000",
   "area": "Kings Norton, Birmingham",
   "outcode": "B30",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "terraced house · near shops, schools and the station · bedrooms, tenure and condition to confirm",
   "guide": [
    160000,
    160000
   ],
   "guide_label": "£160,000 guide · closing 1 Dec 2026",
   "value": [
    215000,
    240000,
    260000
   ],
   "value_label": "£215k–£260k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-01",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-082",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £95k / £105k / £115k · evidence: semi-detached houses on the same street sold for £100,000 (Dec 2021) and £100,000 (Sep 2019); this house last sold for £79,000 (Jan 2018), and prices in the area have risen since · bedrooms, condition and occupancy to confirm in the legal pack; closing date to confirm · the guide is about 24% below the mid value",
   "headline": "Semi-detached house in Billingham, Stockton-on-Tees — guide £80,000, closing date to confirm",
   "area": "Billingham, Stockton-on-Tees",
   "outcode": "TS23",
   "region": "North East",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "semi-detached · freehold · bedrooms and condition to confirm",
   "guide": [
    80000,
    80000
   ],
   "guide_label": "£80,000 guide · closing date to confirm",
   "value": [
    95000,
    105000,
    115000
   ],
   "value_label": "£95k–£115k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": null,
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-083",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £50k / £58k / £70k · evidence: terraced houses on the same street sold for £53,000 (May 2025), £55,000 (Mar 2024) and £53,000 (Feb 2024), and a renovated one for £85,999 (Jun 2024); terraced houses across the town averaged about £72,000 over the last year · the guide range suggests work is needed; condition and occupancy to confirm in the legal pack · the top of the guide is about 22% below the mid value",
   "headline": "Terraced house in Shildon, County Durham — closing 1 Dec, guide £25,000–£45,000",
   "area": "Shildon, County Durham",
   "outcode": "DL4",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "terraced · likely needs work · tenure to confirm",
   "guide": [
    25000,
    45000
   ],
   "guide_label": "£25,000–£45,000 guide · closing 1 Dec 2026",
   "value": [
    50000,
    58000,
    70000
   ],
   "value_label": "£50k–£70k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-01",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-084",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £70k / £80k / £92k · evidence: this house (about 62 sq m) last sold for £58,500 (Oct 2021); terraced houses on the same street sold for £105,000 (Apr 2024), £65,000 (May 2022) and £90,000 (Feb 2021), and an automated estimate puts this house at about £93,000 · condition and occupancy to confirm in the legal pack · the top of the guide is about 25% below the mid value",
   "headline": "Terraced house in Millfield, Sunderland — closing 1 Dec, guide £40,000–£60,000",
   "area": "Millfield, Sunderland",
   "outcode": "SR4",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "terraced · about 62 sq m · tenure to confirm",
   "guide": [
    40000,
    60000
   ],
   "guide_label": "£40,000–£60,000 guide · closing 1 Dec 2026",
   "value": [
    70000,
    80000,
    92000
   ],
   "value_label": "£70k–£92k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-01",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-085",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £340k / £375k / £410k · evidence: flats in the same block sold for £340,000 (two sales, Mar 2022), £350,000 (Jul 2021) and £320,000 (Jun 2015) · a four-bedroom flat, the largest type in the block · leasehold with about 86 years left on a 125-year lease, so budget for a lease extension · service charge, ground rent and occupancy to confirm in the legal pack · the guide is about 23% below the mid value",
   "headline": "Four-bed flat in Roehampton, south-west London — closing 9 Dec, guide £290,000+",
   "area": "Roehampton, London",
   "outcode": "SW15",
   "region": "London",
   "nation": "England",
   "type": "Flat (leasehold)",
   "category": "Residential",
   "config": "4 bed · leasehold, about 86 years left · purpose-built block",
   "guide": [
    290000,
    290000
   ],
   "guide_label": "£290,000+ guide · closing 9 Dec 2026",
   "value": [
    340000,
    375000,
    410000
   ],
   "value_label": "£340k–£410k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-086",
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £680k / £750k / £820k · evidence: a terraced house on the same road sold for £660,000 (Jul 2024), and a four-bedroom house on the road is on the market at £750,000 (asking price) · a three-storey four-bedroom house forming part of a Grade II listed manor house dating from the 15th century, freehold · the evidence is thin, so confidence is low; condition, listed-building constraints and occupancy to confirm in the legal pack · the guide is 20% (top) to 27% (bottom) below the mid value",
   "headline": "Four-bed period house in part of a Grade II listed manor near Sevenoaks, Kent — closing 2 Dec, guide £550,000–£600,000",
   "area": "Dunton Green, Sevenoaks, Kent",
   "outcode": "TN14",
   "region": "South East",
   "nation": "England",
   "type": "Terraced house (part of a Grade II listed manor house)",
   "category": "Residential",
   "config": "4 bed · three storeys · Grade II listed · freehold",
   "guide": [
    550000,
    600000
   ],
   "guide_label": "£550,000–£600,000 guide · closing 2 Dec 2026",
   "value": [
    680000,
    750000,
    820000
   ],
   "value_label": "£680k–£820k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-02",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-087",
   "value_source": "Kemek's analytical range, 24 Nov 2026, after modernisation, with vacant possession: £215k / £240k / £255k · evidence: three-bedroom semi-detached houses in the same postcode sold for £242,175 (Oct 2025), £212,500 (Nov 2024), £245,000 (Jul 2023), £260,000 (Dec 2022), £240,000 (Dec 2022), £255,000 (Oct 2022) and £205,000 (Mar 2021); semi-detached houses on the street averaged about £253,600 over the last year · confidence is High because the evidence is recent and like-for-like · the guide is about 71% below the mid value, far below local prices: expect strong bidding, and check the legal pack for the reason (construction type, title, structure or occupancy) before relying on this range · vacant; needs modernisation",
   "headline": "Vacant three-bed semi with garage and gardens in Fordhouses, Wolverhampton — closing 9 Dec, guide from £59,000",
   "area": "Fordhouses, Wolverhampton",
   "outcode": "WV10",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · 3 receptions · garage · gardens · freehold · vacant · needs modernisation",
   "guide": [
    59000,
    69000
   ],
   "guide_label": "£59,000–£69,000 guide (listings differ) · closing 9 Dec 2026",
   "value": [
    215000,
    240000,
    255000
   ],
   "value_label": "£215k–£255k",
   "value_kind": "Resale value · analytical · after modernisation",
   "confidence": "High",
   "auction_date": "2026-12-09",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-24",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-24"
  },
  {
   "id": "KEM-088",
   "value_source": "Kemek's analytical range, 25 Nov 2026, with vacant possession: £68k / £78k / £90k · evidence: terraced houses on the same street sold for £70,000 (Apr 2025), £68,000 (a three-bed, 2025), £87,000 (Oct 2022) and £97,000 (Jul 2022); the 2025 sales were lower, so condition matters, and the guide is only about 12–14% below them · rent evidence: three-bed terraced houses in the same postcode district are advertised at about £575–£750 a month (most £625–£700), about 13% of the guide a year before costs · condition, tenure and occupancy to confirm in the legal pack · the guide is about 23% below the mid value",
   "headline": "Three-bed terraced house in Hartlepool — closing 15 Dec, guide £60,000",
   "area": "Hartlepool",
   "outcode": "TS25",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition, tenure and occupancy to confirm",
   "guide": [
    60000,
    60000
   ],
   "guide_label": "£60,000 guide · closing 15 Dec 2026",
   "value": [
    68000,
    78000,
    90000
   ],
   "value_label": "£68k–£90k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-15",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-25",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-25"
  },
  {
   "id": "KEM-089",
   "value_source": "Kemek's analytical range, 25 Nov 2026, with vacant possession: £180k / £200k / £220k · evidence: semi-detached houses on the same street sold for £223,000 (Dec 2024), £165,000 (Jul 2024), £195,250 (Dec 2023) and £210,000 (a three-bed, Aug 2022), and another three-bed semi on the street sold for £199,000; semi-detached sales on the street average about £189,600, and a three-bed semi on the street went under offer at an asking price of £190,000 · rent evidence: three-bed semi-detached houses in Acklam are advertised at about £995–£1,250 a month (an extended 1940s semi at £995; newer houses £1,050–£1,250), about 7.5% of the guide a year before costs · on a corner plot; condition, tenure and occupancy to confirm in the legal pack · the guide is about 20% below the mid value",
   "headline": "Three-bed semi-detached house on a corner plot in Acklam, Middlesbrough — closing 15 Dec, guide £160,000",
   "area": "Acklam, Middlesbrough",
   "outcode": "TS5",
   "region": "North East",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · corner plot · condition, tenure and occupancy to confirm",
   "guide": [
    160000,
    160000
   ],
   "guide_label": "£160,000 guide · closing 15 Dec 2026",
   "value": [
    180000,
    200000,
    220000
   ],
   "value_label": "£180k–£220k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-15",
   "tax": "SDLT_RES_HIGHER",
   "stage": "Screening",
   "date_checked": "2026-11-25",
   "published": true,
   "public_fields": [
    "pinned",
    "value_source",
    "deal_room",
    "headline",
    "area",
    "outcode",
    "region",
    "nation",
    "type",
    "category",
    "config",
    "guide",
    "guide_label",
    "value",
    "value_label",
    "value_kind",
    "confidence",
    "date_checked",
    "stage",
    "tax",
    "auction_date"
   ],
   "research_date": "2026-11-25"
  }
 ]
};
