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
   "deal": "KEM-165",
   "pr": "#104"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-082",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-062",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-061",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-060",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-059",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-051",
   "pr": "#102"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-164",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-163",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-162",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-161",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-160",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-159",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-158",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-157",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-156",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-155",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-154",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-153",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-152",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-151",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-150",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-149",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-148",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-147",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-146",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-145",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-144",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-143",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-142",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-141",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-140",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-139",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-138",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-137",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-136",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-135",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-134",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-133",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-132",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-131",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-130",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-129",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-128",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-127",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-126",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-125",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-124",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-123",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-122",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-121",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-120",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-119",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-118",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-117",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-116",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-115",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-114",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-113",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-112",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-111",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-110",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-109",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-108",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-107",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-106",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-105",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-104",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-103",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-102",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-101",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-100",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-099",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-098",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-097",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-096",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-095",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-094",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-093",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-092",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-091",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-090",
   "pr": "#101"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-164",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-163",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-162",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-161",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-160",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-159",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-158",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-157",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-156",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-155",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-154",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-153",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-152",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-151",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-150",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-149",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-148",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-147",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-146",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-145",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-144",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-143",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-142",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-141",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-140",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-139",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-138",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-137",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-136",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-135",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-134",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-133",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-132",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-131",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-130",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-129",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-128",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-127",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-126",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-125",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-124",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-123",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-122",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-121",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-120",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-119",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-118",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-117",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-116",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-115",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-114",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-113",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-112",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-111",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-110",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-109",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-108",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-107",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-106",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-105",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-104",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-103",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-102",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-101",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-100",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-099",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-098",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-097",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-096",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-095",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-094",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-093",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-092",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-091",
   "pr": "#100"
  },
  {
   "date": "2026-11-25",
   "deal": "KEM-090",
   "pr": "#100"
  },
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
   "headline": "Three-bed detached house in Broughton, Milton Keynes — closing 1 Dec, guide £330,000",
   "area": "Broughton, Milton Keynes",
   "outcode": "MK10",
   "region": "South East",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached",
   "guide": [
    330000,
    330000
   ],
   "guide_label": "£330,000 guide · closing 1 Dec 2026",
   "value": [
    420000,
    470000,
    520000
   ],
   "value_label": "£420k–£520k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low",
   "auction_date": "2026-12-01",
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
   "headline": "Grade II listed six-bed former rectory with mature gardens in Brighstone, Isle of Wight — closing 10 Dec, guide £775,000",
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
   "guide_label": "£775,000 guide · closing 10 Dec 2026",
   "value": [
    850000,
    950000,
    1050000
   ],
   "value_label": "£850k–£1.05m",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-10",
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
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-060",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £540k / £590k / £640k · evidence: this cottage sold for £480,800 in May 2013; a ground-floor two-bed on the same road is under offer at £550,000 asking; a two-bed maisonette on the road is asking £800,000 · tenure not yet confirmed",
   "headline": "Vacant two-bed cottage with private garden in Acton's Poets' Corner — closing 10 Dec, guide £550,000",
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
   "guide_label": "£550,000 guide · closing 10 Dec 2026",
   "value": [
    540000,
    590000,
    640000
   ],
   "value_label": "£540k–£640k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-10",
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
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-061",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £520k / £575k / £630k · evidence: this house is recorded as selling for £635,000 in Mar 2022; Appleshaw sales averaged £642,167 over the last year · the guide is well below its last sale, so check the condition and the thatched roof first",
   "headline": "Freehold three-bed house with a large garden in Appleshaw, Andover — closing 10 Dec, guide £390,000–£410,000",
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
   "guide_label": "£390,000–£410,000 guide · closing 10 Dec 2026",
   "value": [
    520000,
    575000,
    630000
   ],
   "value_label": "£520k–£630k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-10",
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
   "research_date": "2026-11-23"
  },
  {
   "id": "KEM-062",
   "value_source": "Kemek's analytical range, 23 Nov 2026: £480k / £530k / £580k · evidence: in the same postcode a terraced cottage sold for £375,000 (Jan 2025) and detached houses for £522,500 (Mar 2022) and £850,000 (Oct 2022) · development potential is subject to planning",
   "headline": "Freehold detached house on just over half an acre near Much Wenlock — closing 10 Dec, guide £420,000",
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
   "guide_label": "£420,000 guide · closing 10 Dec 2026",
   "value": [
    480000,
    530000,
    580000
   ],
   "value_label": "£480k–£580k",
   "value_kind": "Resale value · analytical",
   "confidence": "Low–Medium",
   "auction_date": "2026-12-10",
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
   "value_source": "Kemek's analytical range, 24 Nov 2026, with vacant possession: £95k / £105k / £115k · evidence: semi-detached houses on the same street sold for £100,000 (Dec 2021) and £100,000 (Sep 2019); this house last sold for £79,000 (Jan 2018), and prices in the area have risen since · listed as a two-bed semi-detached bungalow; condition and occupancy to confirm in the legal pack; closing date to confirm · the guide is about 24% below the mid value",
   "headline": "Two-bed semi-detached bungalow in Billingham, Stockton-on-Tees — guide £80,000, closing date to confirm",
   "area": "Billingham, Stockton-on-Tees",
   "outcode": "TS23",
   "region": "North East",
   "nation": "England",
   "type": "Semi-detached bungalow",
   "category": "Residential",
   "config": "2 bed · semi-detached bungalow · freehold · condition to confirm",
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
  },
  {
   "id": "KEM-090",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (627 sales compared): lower quartile £67,250, median £90,000, and £74,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £54,000 in 2005 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 54% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Hartlepool — closing 15 Dec, guide £34,000",
   "area": "Hartlepool",
   "outcode": "TS26",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    34000,
    34000
   ],
   "guide_label": "£34,000 guide (a starting figure) · closing 15 Dec 2026",
   "value": [
    67000,
    74500,
    90000
   ],
   "value_label": "£67k–£90k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-091",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (77 sales compared): lower quartile £85,000, median £107,000, and £108,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 49% below the mid value",
   "headline": "Two-bed terraced house in Boosbeck, Saltburn-by-the-Sea — closing 15 Dec, guide £55,000",
   "area": "Boosbeck, Saltburn-by-the-Sea",
   "outcode": "TS12",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    55000,
    55000
   ],
   "guide_label": "£55,000 guide · closing 15 Dec 2026",
   "value": [
    85000,
    107000,
    108500
   ],
   "value_label": "£85k–£108k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-092",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (489 sales compared): lower quartile £197,000, median £232,500, and £205,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £122,000 in 2022 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 46% below the mid value",
   "headline": "Three-bed semi-detached house in Manchester — closing 15 Dec, guide £110,000",
   "area": "Manchester",
   "outcode": "M9",
   "region": "North West",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    110000,
    110000
   ],
   "guide_label": "£110,000 guide · closing 15 Dec 2026",
   "value": [
    197000,
    205000,
    232500
   ],
   "value_label": "£197k–£232k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-093",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (349 sales compared): lower quartile £200,000, median £235,000, and £218,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 45% below the mid value",
   "headline": "Three-bed semi-detached house in Manchester — closing 15 Dec, guide £120,000",
   "area": "Manchester",
   "outcode": "M40",
   "region": "North West",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    120000,
    120000
   ],
   "guide_label": "£120,000 guide · closing 15 Dec 2026",
   "value": [
    200000,
    218000,
    235000
   ],
   "value_label": "£200k–£235k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-094",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (562 sales compared): lower quartile £70,000, median £90,000, and £78,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £39,999 in 2025 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 29% below the mid value",
   "headline": "Two-bed terraced house in Middlesbrough — closing 15 Dec, guide £55,000",
   "area": "Middlesbrough",
   "outcode": "TS1",
   "region": "North East",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    55000,
    55000
   ],
   "guide_label": "£55,000 guide · closing 15 Dec 2026",
   "value": [
    70000,
    78000,
    90000
   ],
   "value_label": "£70k–£90k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-095",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (973 sales compared): lower quartile £215,000, median £258,500, and £295,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £39,000 in 2026 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 85% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Kings Heath, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Kings Heath, Birmingham",
   "outcode": "B14",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    215000,
    258500,
    295000
   ],
   "value_label": "£215k–£295k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-096",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (356 sales compared): lower quartile £281,500, median £323,000, and £315,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 86% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed detached house in Dudley — closing 9 Dec, guide £44,000",
   "area": "Dudley",
   "outcode": "DY3",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · condition to confirm · tenure to confirm",
   "guide": [
    44000,
    44000
   ],
   "guide_label": "£44,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    281500,
    315000,
    323000
   ],
   "value_label": "£282k–£323k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-097",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (661 sales compared): lower quartile £185,000, median £213,000, and £237,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 82% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Sheldon, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Sheldon, Birmingham",
   "outcode": "B26",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    185000,
    213000,
    237500
   ],
   "value_label": "£185k–£238k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-098",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (551 sales compared): lower quartile £185,000, median £210,000, and £215,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 81% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Sheldon, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Sheldon, Birmingham",
   "outcode": "B26",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    185000,
    210000,
    215000
   ],
   "value_label": "£185k–£215k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-099",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (536 sales compared): lower quartile £181,000, median £205,000, and £214,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £43,000 in 1996 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 81% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Shard End, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Shard End, Birmingham",
   "outcode": "B34",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    181000,
    205000,
    214000
   ],
   "value_label": "£181k–£214k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-100",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (591 sales compared): lower quartile £200,000, median £265,000, and £265,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £170,000 in 2024 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 82% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Balsall Heath, Birmingham — closing 9 Dec, guide £49,000",
   "area": "Balsall Heath, Birmingham",
   "outcode": "B12",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    49000,
    49000
   ],
   "guide_label": "£49,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    200000,
    265000,
    265000
   ],
   "value_label": "£200k–£265k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-101",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (634 sales compared): lower quartile £187,125, median £215,000, and £216,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 81% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Hednesford, Cannock — closing 9 Dec, guide £40,000",
   "area": "Hednesford, Cannock",
   "outcode": "WS12",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    40000,
    40000
   ],
   "guide_label": "£40,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    187000,
    215000,
    216500
   ],
   "value_label": "£187k–£216k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-102",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (381 sales compared): lower quartile £187,500, median £219,625, and £199,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 80% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Quinton, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Quinton, Birmingham",
   "outcode": "B32",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    187500,
    199500,
    219500
   ],
   "value_label": "£188k–£220k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-103",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (586 sales compared): lower quartile £193,025, median £220,000, and £243,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 78% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in West Bromwich — closing 9 Dec, guide £49,000",
   "area": "West Bromwich",
   "outcode": "B70",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    49000,
    49000
   ],
   "guide_label": "£49,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    193000,
    220000,
    243500
   ],
   "value_label": "£193k–£244k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-104",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (147 sales compared): lower quartile £240,000, median £280,000, and £230,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £98,000 in 2019 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · let, according to the marketing; condition not stated · the guide is about 79% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Detached house in Willenhall — closing 9 Dec, guide £50,000",
   "area": "Willenhall",
   "outcode": "WV13",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "bedrooms to confirm · detached · let (reported) · condition to confirm · tenure to confirm",
   "guide": [
    50000,
    50000
   ],
   "guide_label": "£50,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    230000,
    240000,
    280000
   ],
   "value_label": "£230k–£280k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-105",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (354 sales compared): lower quartile £140,000, median £165,000, and £177,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £95,000 in 2021 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 76% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Walsall — closing 9 Dec, guide £39,000",
   "area": "Walsall",
   "outcode": "WS2",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    140000,
    165000,
    177500
   ],
   "value_label": "£140k–£178k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-106",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (946 sales compared): lower quartile £175,000, median £200,000, and £177,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 78% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Hay Mills, Birmingham — closing 9 Dec, guide £39,000",
   "area": "Hay Mills, Birmingham",
   "outcode": "B25",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    39000,
    39000
   ],
   "guide_label": "£39,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    175000,
    177500,
    200000
   ],
   "value_label": "£175k–£200k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-107",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (267 sales compared): lower quartile £170,000, median £191,000, and £179,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £53,000 in 2002 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 78% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Chelmsley Wood, Birmingham — closing 9 Dec, guide £40,000",
   "area": "Chelmsley Wood, Birmingham",
   "outcode": "B37",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    40000,
    40000
   ],
   "guide_label": "£40,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    170000,
    179000,
    191000
   ],
   "value_label": "£170k–£191k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-108",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (328 sales compared): lower quartile £158,750, median £176,000, and £177,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 75% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Walsall — closing 9 Dec, guide £44,000",
   "area": "Walsall",
   "outcode": "WS3",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    44000,
    44000
   ],
   "guide_label": "£44,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    159000,
    176000,
    177500
   ],
   "value_label": "£159k–£178k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-109",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (733 sales compared): lower quartile £180,000, median £207,000, and £192,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £92,500 in 2005 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 75% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Kitts Green, Birmingham — closing 9 Dec, guide £49,000",
   "area": "Kitts Green, Birmingham",
   "outcode": "B33",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    49000,
    49000
   ],
   "guide_label": "£49,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    180000,
    192500,
    207000
   ],
   "value_label": "£180k–£207k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-110",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (500 sales compared): lower quartile £190,000, median £229,500, and £180,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 74% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Quinton, Birmingham — closing 9 Dec, guide £49,000",
   "area": "Quinton, Birmingham",
   "outcode": "B32",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    49000,
    49000
   ],
   "guide_label": "£49,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    180000,
    190000,
    229500
   ],
   "value_label": "£180k–£230k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-111",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (431 sales compared): lower quartile £160,000, median £185,000, and £181,750 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £107,500 in 2020 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · let, according to the marketing; condition not stated · the guide is about 73% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Terraced house in Brierley Hill — closing 9 Dec, guide £50,000",
   "area": "Brierley Hill",
   "outcode": "DY5",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "bedrooms to confirm · terraced · let (reported) · condition to confirm · tenure to confirm",
   "guide": [
    50000,
    50000
   ],
   "guide_label": "£50,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    160000,
    182000,
    185000
   ],
   "value_label": "£160k–£185k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-112",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (475 sales compared): lower quartile £226,500, median £275,000, and £251,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 73% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Quinton, Birmingham — closing 9 Dec, guide £69,000",
   "area": "Quinton, Birmingham",
   "outcode": "B32",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    69000,
    69000
   ],
   "guide_label": "£69,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    226500,
    251000,
    275000
   ],
   "value_label": "£226k–£275k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-113",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (674 sales compared): lower quartile £170,000, median £197,000, and £175,750 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 72% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Ward End, Birmingham — closing 9 Dec, guide £49,000",
   "area": "Ward End, Birmingham",
   "outcode": "B8",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    49000,
    49000
   ],
   "guide_label": "£49,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    170000,
    176000,
    197000
   ],
   "value_label": "£170k–£197k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-114",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (773 sales compared): lower quartile £167,000, median £190,000, and £175,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £18,500 in 1999 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 71% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Bordesley Green, Birmingham — closing 9 Dec, guide £50,000",
   "area": "Bordesley Green, Birmingham",
   "outcode": "B9",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    50000,
    50000
   ],
   "guide_label": "£50,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    167000,
    175000,
    190000
   ],
   "value_label": "£167k–£190k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-115",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (328 sales compared): lower quartile £158,750, median £176,000, and £177,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 70% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Walsall — closing 9 Dec, guide £52,000",
   "area": "Walsall",
   "outcode": "WS3",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    52000,
    52000
   ],
   "guide_label": "£52,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    159000,
    176000,
    177500
   ],
   "value_label": "£159k–£178k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-116",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (249 sales compared): lower quartile £165,000, median £194,995, and £162,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £80,000 in 2008 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 70% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Terraced house in Wolverhampton — closing 9 Dec, guide £50,000",
   "area": "Wolverhampton",
   "outcode": "WV8",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "bedrooms to confirm · terraced · condition to confirm · tenure to confirm",
   "guide": [
    50000,
    50000
   ],
   "guide_label": "£50,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    162500,
    165000,
    195000
   ],
   "value_label": "£162k–£195k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-117",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (548 sales compared): lower quartile £210,000, median £245,000, and £293,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 61% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Coventry — closing 9 Dec, guide £95,000",
   "area": "Coventry",
   "outcode": "CV2",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    95000,
    95000
   ],
   "guide_label": "£95,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    210000,
    245000,
    293000
   ],
   "value_label": "£210k–£293k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-118",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (1011 sales compared): lower quartile £210,000, median £243,000, and £250,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £157,500 in 2021 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 65% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed semi-detached house in Amblecote, Stourbridge — closing 9 Dec, guide £85,000",
   "area": "Amblecote, Stourbridge",
   "outcode": "DY8",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "2 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    85000,
    85000
   ],
   "guide_label": "£85,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    210000,
    243000,
    250000
   ],
   "value_label": "£210k–£250k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-119",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (802 sales compared): lower quartile £208,125, median £240,000, and £218,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £90,000 in 2008 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 66% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Stourbridge — closing 9 Dec, guide £75,000",
   "area": "Stourbridge",
   "outcode": "DY9",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    75000,
    75000
   ],
   "guide_label": "£75,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    208000,
    218000,
    240000
   ],
   "value_label": "£208k–£240k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-120",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (462 sales compared): lower quartile £211,250, median £240,000, and £263,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 60% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Oldbury — closing 9 Dec, guide £95,000",
   "area": "Oldbury",
   "outcode": "B68",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    95000,
    95000
   ],
   "guide_label": "£95,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    211000,
    240000,
    263000
   ],
   "value_label": "£211k–£263k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-121",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (299 sales compared): lower quartile £180,000, median £205,000, and £185,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 57% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in West Bromwich — closing 9 Dec, guide £79,000",
   "area": "West Bromwich",
   "outcode": "B71",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    79000,
    79000
   ],
   "guide_label": "£79,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    180000,
    185000,
    205000
   ],
   "value_label": "£180k–£205k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-122",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (295 sales compared): lower quartile £315,000, median £380,000, and £397,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 54% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed semi-detached house in Sutton Coldfield — closing 9 Dec, guide £175,000",
   "area": "Sutton Coldfield",
   "outcode": "B75",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "2 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    175000,
    175000
   ],
   "guide_label": "£175,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    315000,
    380000,
    397000
   ],
   "value_label": "£315k–£397k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-123",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (253 sales compared): lower quartile £244,500, median £290,000, and £223,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £124,500 in 2003 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 57% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Sutton Coldfield — closing 9 Dec, guide £105,000",
   "area": "Sutton Coldfield",
   "outcode": "B75",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    105000,
    105000
   ],
   "guide_label": "£105,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    223500,
    244500,
    290000
   ],
   "value_label": "£224k–£290k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-124",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (836 sales compared): lower quartile £232,000, median £280,000, and £367,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 38% below the mid value",
   "headline": "Three-bed terraced house in Selly Oak, Birmingham — closing 9 Dec, guide £175,000",
   "area": "Selly Oak, Birmingham",
   "outcode": "B29",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    175000,
    175000
   ],
   "guide_label": "£175,000 guide · closing 9 Dec 2026",
   "value": [
    232000,
    280000,
    367500
   ],
   "value_label": "£232k–£368k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-125",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (202 sales compared): lower quartile £190,000, median £219,975, and £208,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 50% below the mid value",
   "headline": "Three-bed terraced house in Aldridge, Walsall — closing 9 Dec, guide £104,000",
   "area": "Aldridge, Walsall",
   "outcode": "WS9",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    104000,
    104000
   ],
   "guide_label": "£104,000 guide · closing 9 Dec 2026",
   "value": [
    190000,
    208000,
    220000
   ],
   "value_label": "£190k–£220k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-126",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (780 sales compared): lower quartile £200,000, median £225,000, and £244,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 44% below the mid value",
   "headline": "Three-bed semi-detached house in Perry Barr, Birmingham — closing 9 Dec, guide £125,000",
   "area": "Perry Barr, Birmingham",
   "outcode": "B42",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    125000,
    125000
   ],
   "guide_label": "£125,000 guide · closing 9 Dec 2026",
   "value": [
    200000,
    225000,
    244000
   ],
   "value_label": "£200k–£244k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-127",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (341 sales compared): lower quartile £285,000, median £370,000, and £267,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £200,000 in 2022 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 51% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Four-bed detached house in Wolverhampton — closing 9 Dec, guide £140,000",
   "area": "Wolverhampton",
   "outcode": "WV6",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "4 bed · detached · condition to confirm · tenure to confirm",
   "guide": [
    140000,
    140000
   ],
   "guide_label": "£140,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    267500,
    285000,
    370000
   ],
   "value_label": "£268k–£370k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-128",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (420 sales compared): lower quartile £175,000, median £195,500, and £171,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £95,000 in 2007 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · let, according to the marketing; condition not stated · the guide is about 49% below the mid value",
   "headline": "Three-bed terraced house in Tamworth — closing 9 Dec, guide £90,000",
   "area": "Tamworth",
   "outcode": "B77",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · let (reported) · condition to confirm · tenure to confirm",
   "guide": [
    90000,
    90000
   ],
   "guide_label": "£90,000 guide · closing 9 Dec 2026",
   "value": [
    171000,
    175000,
    195500
   ],
   "value_label": "£171k–£196k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-129",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (434 sales compared): lower quartile £145,000, median £172,000, and £152,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £87,500 in 2017 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 47% below the mid value",
   "headline": "Three-bed terraced house in Wolverhampton — closing 9 Dec, guide £80,000",
   "area": "Wolverhampton",
   "outcode": "WV10",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    80000,
    80000
   ],
   "guide_label": "£80,000 guide · closing 9 Dec 2026",
   "value": [
    145000,
    152000,
    172000
   ],
   "value_label": "£145k–£172k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-130",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (574 sales compared): lower quartile £390,000, median £469,500, and £560,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £440,000 in 2024 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 37% below the mid value",
   "headline": "Three-bed detached house in Sutton Coldfield — closing 9 Dec, guide £295,000",
   "area": "Sutton Coldfield",
   "outcode": "B72",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · needs work (reported) · tenure to confirm",
   "guide": [
    295000,
    295000
   ],
   "guide_label": "£295,000 guide · closing 9 Dec 2026",
   "value": [
    390000,
    469500,
    560000
   ],
   "value_label": "£390k–£560k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-131",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (331 sales compared): lower quartile £175,000, median £203,000, and £201,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £70,500 in 2006 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · let, according to the marketing; condition not stated · the guide is about 45% below the mid value",
   "headline": "Three-bed terraced house in Tipton — closing 9 Dec, guide £110,000",
   "area": "Tipton",
   "outcode": "DY4",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · let (reported) · condition to confirm · tenure to confirm",
   "guide": [
    110000,
    110000
   ],
   "guide_label": "£110,000 guide · closing 9 Dec 2026",
   "value": [
    175000,
    201000,
    203000
   ],
   "value_label": "£175k–£203k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-132",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (290 sales compared): lower quartile £170,000, median £192,500, and £167,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £76,500 in 2006 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 44% below the mid value",
   "headline": "Three-bed terraced house in Rowley Regis — closing 9 Dec, guide £95,000",
   "area": "Rowley Regis",
   "outcode": "B65",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    95000,
    95000
   ],
   "guide_label": "£95,000 guide · closing 9 Dec 2026",
   "value": [
    167000,
    170000,
    192500
   ],
   "value_label": "£167k–£192k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-133",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (206 sales compared): lower quartile £185,000, median £211,000, and £184,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 41% below the mid value",
   "headline": "Two-bed terraced house in Walsall — closing 9 Dec, guide £109,000",
   "area": "Walsall",
   "outcode": "WS5",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    109000,
    109000
   ],
   "guide_label": "£109,000 guide · closing 9 Dec 2026",
   "value": [
    184000,
    185000,
    211000
   ],
   "value_label": "£184k–£211k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-134",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (980 sales compared): lower quartile £212,875, median £258,500, and £311,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £175,000 in 2006 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 28% below the mid value",
   "headline": "Three-bed terraced house in Kings Heath, Birmingham — closing 9 Dec, guide £185,000",
   "area": "Kings Heath, Birmingham",
   "outcode": "B14",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    185000,
    185000
   ],
   "guide_label": "£185,000 guide · closing 9 Dec 2026",
   "value": [
    213000,
    258500,
    311000
   ],
   "value_label": "£213k–£311k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-135",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (441 sales compared): lower quartile £150,000, median £170,000, and £161,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £64,000 in 2008 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · let, according to the marketing; condition not stated · the guide is about 39% below the mid value",
   "headline": "Three-bed terraced house in Walsall — closing 9 Dec, guide £99,000",
   "area": "Walsall",
   "outcode": "WS2",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · let (reported) · condition to confirm · tenure to confirm",
   "guide": [
    99000,
    99000
   ],
   "guide_label": "£99,000 guide · closing 9 Dec 2026",
   "value": [
    150000,
    161500,
    170000
   ],
   "value_label": "£150k–£170k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-136",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (254 sales compared): lower quartile £266,000, median £310,000, and £322,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £284,500 in 2018 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 35% below the mid value",
   "headline": "Three-bed detached house in Nuneaton — closing 9 Dec, guide £200,000",
   "area": "Nuneaton",
   "outcode": "CV10",
   "region": "West Midlands",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · condition to confirm · tenure to confirm",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000 guide · closing 9 Dec 2026",
   "value": [
    266000,
    310000,
    322500
   ],
   "value_label": "£266k–£322k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-137",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (789 sales compared): lower quartile £245,000, median £283,500, and £262,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 37% below the mid value",
   "headline": "Three-bed semi-detached house in Kings Norton, Birmingham — closing 9 Dec, guide £165,000",
   "area": "Kings Norton, Birmingham",
   "outcode": "B30",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    165000,
    165000
   ],
   "guide_label": "£165,000 guide · closing 9 Dec 2026",
   "value": [
    245000,
    262000,
    283500
   ],
   "value_label": "£245k–£284k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-138",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (497 sales compared): lower quartile £154,350, median £175,000, and £167,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 37% below the mid value",
   "headline": "Three-bed terraced house in Walsall — closing 9 Dec, guide £106,000",
   "area": "Walsall",
   "outcode": "WS3",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    106000,
    106000
   ],
   "guide_label": "£106,000 guide · closing 9 Dec 2026",
   "value": [
    154500,
    167500,
    175000
   ],
   "value_label": "£154k–£175k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-139",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (562 sales compared): lower quartile £170,000, median £195,000, and £177,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 35% below the mid value",
   "headline": "Three-bed terraced house in Oldbury — closing 9 Dec, guide £115,000",
   "area": "Oldbury",
   "outcode": "B69",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    115000,
    115000
   ],
   "guide_label": "£115,000 guide · closing 9 Dec 2026",
   "value": [
    170000,
    177500,
    195000
   ],
   "value_label": "£170k–£195k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-140",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (542 sales compared): lower quartile £180,000, median £210,000, and £216,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 33% below the mid value",
   "headline": "Four-bed semi-detached house in Walsall — closing 9 Dec, guide £141,000",
   "area": "Walsall",
   "outcode": "WS2",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "4 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    141000,
    141000
   ],
   "guide_label": "£141,000 guide · closing 9 Dec 2026",
   "value": [
    180000,
    210000,
    216000
   ],
   "value_label": "£180k–£216k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-141",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (949 sales compared): lower quartile £175,000, median £200,000, and £175,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £86,731 in 2018 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 34% below the mid value",
   "headline": "Two-bed terraced house in South Yardley, Birmingham — closing 9 Dec, guide £115,000",
   "area": "South Yardley, Birmingham",
   "outcode": "B25",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    115000,
    115000
   ],
   "guide_label": "£115,000 guide · closing 9 Dec 2026",
   "value": [
    175000,
    175000,
    200000
   ],
   "value_label": "£175k–£200k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-142",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (758 sales compared): lower quartile £180,000, median £230,000, and £185,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 34% below the mid value",
   "headline": "Two-bed terraced house in Balsall Heath, Birmingham — closing 9 Dec, guide £123,000",
   "area": "Balsall Heath, Birmingham",
   "outcode": "B12",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    123000,
    123000
   ],
   "guide_label": "£123,000 guide · closing 9 Dec 2026",
   "value": [
    180000,
    185000,
    230000
   ],
   "value_label": "£180k–£230k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-143",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (579 sales compared): lower quartile £180,000, median £207,500, and £205,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £115,000 in 2017 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 32% below the mid value",
   "headline": "Three-bed semi-detached house in Willenhall — closing 9 Dec, guide £139,000",
   "area": "Willenhall",
   "outcode": "WV12",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    139000,
    139000
   ],
   "guide_label": "£139,000 guide · closing 9 Dec 2026",
   "value": [
    180000,
    205500,
    207500
   ],
   "value_label": "£180k–£208k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-144",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (347 sales compared): lower quartile £162,000, median £190,000, and £190,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £105,000 in 2006 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 29% below the mid value",
   "headline": "Three-bed terraced house in West Bromwich — closing 9 Dec, guide £135,000",
   "area": "West Bromwich",
   "outcode": "B70",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    135000,
    135000
   ],
   "guide_label": "£135,000 guide · closing 9 Dec 2026",
   "value": [
    162000,
    190000,
    190000
   ],
   "value_label": "£162k–£190k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-145",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (322 sales compared): lower quartile £138,250, median £164,500, and £131,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 31% below the mid value",
   "headline": "Two-bed terraced house in Walsall — closing 9 Dec, guide £95,000",
   "area": "Walsall",
   "outcode": "WS1",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    95000,
    95000
   ],
   "guide_label": "£95,000 guide · closing 9 Dec 2026",
   "value": [
    131000,
    138000,
    164500
   ],
   "value_label": "£131k–£164k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-146",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (463 sales compared): lower quartile £192,750, median £220,000, and £200,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 25% below the mid value",
   "headline": "Four-bed semi-detached house in Tipton — closing 9 Dec, guide £150,000",
   "area": "Tipton",
   "outcode": "DY4",
   "region": "West Midlands",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "4 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    150000,
    150000
   ],
   "guide_label": "£150,000 guide · closing 9 Dec 2026",
   "value": [
    193000,
    200000,
    220000
   ],
   "value_label": "£193k–£220k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-147",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (424 sales compared): lower quartile £159,625, median £200,000, and £221,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 28% below the mid value",
   "headline": "Three-bed terraced house in Hockley, Birmingham — closing 15 Dec, guide £145,000",
   "area": "Hockley, Birmingham",
   "outcode": "B18",
   "region": "West Midlands",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    145000,
    145000
   ],
   "guide_label": "£145,000 guide · closing 15 Dec 2026",
   "value": [
    159500,
    200000,
    221000
   ],
   "value_label": "£160k–£221k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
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
   "id": "KEM-148",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (86 sales compared): lower quartile £261,250, median £312,500, and £325,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 73% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed detached house in Emneth, Wisbech — closing 9 Dec, guide £85,000",
   "area": "Emneth, Wisbech",
   "outcode": "PE14",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · needs work (reported) · tenure to confirm",
   "guide": [
    85000,
    85000
   ],
   "guide_label": "£85,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    261000,
    312500,
    325000
   ],
   "value_label": "£261k–£325k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-149",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (194 sales compared): lower quartile £165,000, median £187,500, and £163,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £100,000 in 2006 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 61% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed terraced house in Thetford — closing 9 Dec, guide £65,000",
   "area": "Thetford",
   "outcode": "IP24",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    65000,
    65000
   ],
   "guide_label": "£65,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    163500,
    165000,
    187500
   ],
   "value_label": "£164k–£188k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-150",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (486 sales compared): lower quartile £325,000, median £372,500, and £350,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £122,000 in 2004 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 60% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Three-bed semi-detached house in Southend-on-Sea — closing 9 Dec, guide £140,000",
   "area": "Southend-on-Sea",
   "outcode": "SS2",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    140000,
    140000
   ],
   "guide_label": "£140,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    325000,
    350000,
    372500
   ],
   "value_label": "£325k–£372k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-151",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (135 sales compared): lower quartile £317,750, median £360,000, and £316,250 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 59% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Four-bed semi-detached house in Ely — closing 9 Dec, guide £130,000",
   "area": "Ely",
   "outcode": "CB7",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "4 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    130000,
    130000
   ],
   "guide_label": "£130,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    316000,
    318000,
    360000
   ],
   "value_label": "£316k–£360k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-152",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (454 sales compared): lower quartile £242,625, median £277,250, and £318,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing describes it as ready to move into · the guide is about 46% below the mid value",
   "headline": "Three-bed semi-detached house in Ipswich — closing 9 Dec, guide £150,000",
   "area": "Ipswich",
   "outcode": "IP4",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · described as ready to move into · tenure to confirm",
   "guide": [
    150000,
    150000
   ],
   "guide_label": "£150,000 guide · closing 9 Dec 2026",
   "value": [
    242500,
    277000,
    318500
   ],
   "value_label": "£242k–£318k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-153",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (1049 sales compared): lower quartile £365,000, median £395,000, and £415,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 49% below the mid value",
   "headline": "Two-bed terraced house in Dagenham — closing 9 Dec, guide £200,000",
   "area": "Dagenham",
   "outcode": "RM8",
   "region": "London",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · condition to confirm · tenure to confirm",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000 guide · closing 9 Dec 2026",
   "value": [
    365000,
    395000,
    415000
   ],
   "value_label": "£365k–£415k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-154",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (264 sales compared): lower quartile £324,375, median £385,000, and £440,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 43% below the mid value",
   "headline": "Three-bed detached house in Ipswich — closing 9 Dec, guide £220,000",
   "area": "Ipswich",
   "outcode": "IP4",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · needs work (reported) · tenure to confirm",
   "guide": [
    220000,
    220000
   ],
   "guide_label": "£220,000 guide · closing 9 Dec 2026",
   "value": [
    324500,
    385000,
    440000
   ],
   "value_label": "£324k–£440k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-155",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (179 sales compared): lower quartile £376,500, median £425,000, and £395,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £325,000 in 2023 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 49% below the mid value",
   "headline": "Five-bed semi-detached house in Dagenham — closing 9 Dec, guide £200,000",
   "area": "Dagenham",
   "outcode": "RM10",
   "region": "London",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "5 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000 guide · closing 9 Dec 2026",
   "value": [
    376500,
    395000,
    425000
   ],
   "value_label": "£376k–£425k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-156",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (40 sales compared): lower quartile £348,750, median £428,500, and £517,475 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £725,000 in 2017 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 36% below the mid value",
   "headline": "Five-bed detached house in Wicken, Ely — closing 9 Dec, guide £275,000",
   "area": "Wicken, Ely",
   "outcode": "CB7",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "5 bed · detached · needs work (reported) · tenure to confirm",
   "guide": [
    275000,
    275000
   ],
   "guide_label": "£275,000 guide · closing 9 Dec 2026",
   "value": [
    349000,
    428500,
    517500
   ],
   "value_label": "£349k–£518k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-157",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (701 sales compared): lower quartile £175,000, median £205,000, and £157,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 51% below the mid value · a guide this far below local sales is usually a starting figure: expect a much higher price, and check the legal pack for the reason before relying on this range",
   "headline": "Two-bed terraced house in Ipswich — closing 9 Dec, guide £85,000",
   "area": "Ipswich",
   "outcode": "IP4",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    85000,
    85000
   ],
   "guide_label": "£85,000 guide (a starting figure) · closing 9 Dec 2026",
   "value": [
    157500,
    175000,
    205000
   ],
   "value_label": "£158k–£205k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-158",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (665 sales compared): lower quartile £386,000, median £430,000, and £367,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £282,000 in 2026 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 48% below the mid value",
   "headline": "Three-bed terraced house in Romford — closing 9 Dec, guide £200,000",
   "area": "Romford",
   "outcode": "RM3",
   "region": "London",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "3 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    200000,
    200000
   ],
   "guide_label": "£200,000 guide · closing 9 Dec 2026",
   "value": [
    367500,
    386000,
    430000
   ],
   "value_label": "£368k–£430k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-159",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (639 sales compared): lower quartile £221,375, median £250,000, and £210,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £36,000 in 1998 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 46% below the mid value",
   "headline": "Three-bed semi-detached house in Ipswich — closing 9 Dec, guide £120,000",
   "area": "Ipswich",
   "outcode": "IP2",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    120000,
    120000
   ],
   "guide_label": "£120,000 guide · closing 9 Dec 2026",
   "value": [
    210000,
    221500,
    250000
   ],
   "value_label": "£210k–£250k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-160",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of detached houses within about 2 miles over the last 24 months (204 sales compared): lower quartile £295,000, median £344,000, and £370,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 36% below the mid value",
   "headline": "Three-bed detached house in Harwich — closing 9 Dec, guide £220,000",
   "area": "Harwich",
   "outcode": "CO12",
   "region": "East of England",
   "nation": "England",
   "type": "Detached house",
   "category": "Residential",
   "config": "3 bed · detached · needs work (reported) · tenure to confirm",
   "guide": [
    220000,
    220000
   ],
   "guide_label": "£220,000 guide · closing 9 Dec 2026",
   "value": [
    295000,
    344000,
    370000
   ],
   "value_label": "£295k–£370k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-161",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (245 sales compared): lower quartile £300,000, median £329,000, and £375,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 29% below the mid value",
   "headline": "Three-bed semi-detached house in Braintree — closing 9 Dec, guide £235,000",
   "area": "Braintree",
   "outcode": "CM7",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "3 bed · semi-detached · needs work (reported) · tenure to confirm",
   "guide": [
    235000,
    235000
   ],
   "guide_label": "£235,000 guide · closing 9 Dec 2026",
   "value": [
    300000,
    329000,
    375000
   ],
   "value_label": "£300k–£375k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-162",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (36 sales compared): lower quartile £164,375, median £185,750, and £194,000 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £77,950 in 2002 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 33% below the mid value",
   "headline": "Two-bed terraced house in Wittering, Peterborough — closing 9 Dec, guide £125,000",
   "area": "Wittering, Peterborough",
   "outcode": "PE8",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    125000,
    125000
   ],
   "guide_label": "£125,000 guide · closing 9 Dec 2026",
   "value": [
    164500,
    186000,
    194000
   ],
   "value_label": "£164k–£194k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-163",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of semi-detached houses within about 2 miles over the last 24 months (919 sales compared): lower quartile £230,000, median £263,000, and £271,500 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £230,000 in 2024 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · condition not stated · the guide is about 28% below the mid value",
   "headline": "Two-bed semi-detached house in Ipswich — closing 9 Dec, guide £190,000",
   "area": "Ipswich",
   "outcode": "IP4",
   "region": "East of England",
   "nation": "England",
   "type": "Semi-detached house",
   "category": "Residential",
   "config": "2 bed · semi-detached · condition to confirm · tenure to confirm",
   "guide": [
    190000,
    190000
   ],
   "guide_label": "£190,000 guide · closing 9 Dec 2026",
   "value": [
    230000,
    263000,
    271500
   ],
   "value_label": "£230k–£272k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-164",
   "value_source": "Confidence High: the director's view, 25 Nov 2026 · Kemek's screening range, 24 Nov 2026, from Land Registry sold prices of terraced houses within about 2 miles over the last 24 months (579 sales compared): lower quartile £230,000, median £260,000, and £208,750 as the median of the 10 nearest sales; the range runs from the lowest to the highest of those three, with the middle one as the mid value; this house last sold for £108,000 in 2004 · a screening figure, not a valuation: bedrooms, size and condition are not matched, so the real value may be lower · the marketing says it needs work · the guide is about 35% below the mid value",
   "headline": "Two-bed terraced house in Colchester — closing 9 Dec, guide £150,000",
   "area": "Colchester",
   "outcode": "CO1",
   "region": "East of England",
   "nation": "England",
   "type": "Terraced house",
   "category": "Residential",
   "config": "2 bed · terraced · needs work (reported) · tenure to confirm",
   "guide": [
    150000,
    150000
   ],
   "guide_label": "£150,000 guide · closing 9 Dec 2026",
   "value": [
    209000,
    230000,
    260000
   ],
   "value_label": "£209k–£260k",
   "value_kind": "Resale value · screening estimate · confidence set by the director",
   "confidence": "High",
   "auction_date": "2026-12-09",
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
   "id": "KEM-165",
   "value_source": "Kemek's analytical range, 25 Nov 2026, with vacant possession: £72k / £85k / £96k · evidence: houses on the same street sold for £96,000 and £72,000 (both Mar 2026), £86,000 (Sep 2025), £85,000 (Sep 2024) and £87,250 (Oct 2023); the street averaged about £84,700 over the last year; this house last sold for £69,000 in Dec 2018 · bedrooms, size and condition are not matched, and an end terrace may differ from the mid-terraces sold · the guide is about 21% below the mid value, short of Kemek's 25% test · let at £600 a month (£7,200 a year) as reported by the agent, about 10.7% gross on the guide; tenancy terms to confirm from the legal pack · offered in an online auction that ended 17 Nov 2026 and did not sell (bidding reached £69,000); availability and price after the auction to confirm",
   "headline": "Tenanted two-bed end-terrace house in Darlington, let at £600 a month — unsold at auction 17 Nov, guide £67,000",
   "area": "Darlington, County Durham",
   "outcode": "DL3",
   "region": "North East",
   "nation": "England",
   "type": "End-terrace house",
   "category": "Residential",
   "config": "2 bed · end terrace · freehold · EPC D · let at £600 a month",
   "guide": [
    67000,
    67000
   ],
   "guide_label": "£67,000 guide · unsold at the online auction that ended 17 Nov 2026",
   "value": [
    72000,
    85000,
    96000
   ],
   "value_label": "£72k–£96k",
   "value_kind": "Resale value · analytical · with vacant possession",
   "confidence": "Medium",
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
