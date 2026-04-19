export const FINANCIALS = {
  revenue: [
    // Segments pre-2024 exclude Ice Cream (reported within Foods/Other)
    { year: "2015", total: 53.27, beauty: 9.1,  personal: 12.6, home: 11.2, foods: 20.37, icecream: 0 },
    { year: "2016", total: 52.71, beauty: 9.3,  personal: 12.9, home: 11.4, foods: 19.11, icecream: 0 },
    { year: "2017", total: 53.55, beauty: 9.6,  personal: 13.1, home: 11.9, foods: 18.95, icecream: 0 },
    { year: "2018", total: 50.98, beauty: 9.8,  personal: 13.2, home: 11.6, foods: 16.38, icecream: 0 },
    { year: "2019", total: 51.98, beauty: 10.2, personal: 13.4, home: 11.8, foods: 16.58, icecream: 0 },
    { year: "2020", total: 50.71, beauty: 9.8,  personal: 13.2, home: 12.4, foods: 15.31, icecream: 0 },
    { year: "2021", total: 52.44, beauty: 10.6, personal: 14.1, home: 12.8, foods: 14.94, icecream: 0 },
    // 2022: +€7.6B reflects commodity-driven price increases across all segments (not acquisitions)
    { year: "2022", total: 60.07, beauty: 12.4, personal: 16.2, home: 15.1, foods: 16.37, icecream: 0 },
    { year: "2023", total: 59.60, beauty: 12.9, personal: 14.1, home: 12.9, foods: 13.2,  icecream: 8.1 },
    // FY2024: Source — Unilever Annual Report & Accounts 2024
    { year: "2024", total: 60.76, beauty: 13.2, personal: 13.6, home: 12.4, foods: 13.4,  icecream: 8.3 },
  ],
  margins: [
    // Source: Unilever FY2024 Annual Report & Results
    { metric: "Gross Margin",  value: 45.0 }, // +280bps — highest in a decade
    { metric: "EBIT Margin",   value: 18.4 }, // Underlying operating margin +170bps
    { metric: "Net Margin",    value: 9.5  }, // Reported profit margin (net of tax & one-offs)
    { metric: "ROIC",          value: 18.1 }, // Underlying ROIC +190bps
    { metric: "ROE",           value: 38.6 },
  ],
  competitors: [
    { name: "Unilever", revenue: 60.8,  ebitMargin: 18.4, rndPct: 2.1 },
    // P&G reports in USD; FY2024 ~$84B (~€78B at 1.08 USD/EUR avg rate)
    { name: "P&G",     revenue: 78.0,  ebitMargin: 21.4, rndPct: 2.8 },
    { name: "Nestlé",  revenue: 91.4,  ebitMargin: 17.2, rndPct: 1.9 },
  ]
};

// ── 10-YEAR ANNUAL MILESTONES ────────────────────────────────────────────────
export const ANNUAL_MILESTONES = [
  { year: "2015", event: "Spreads Strategy Debate", note: "Internal debate on divesting Spreads begins. Revenue €53.3B. Beauty & Wellbeing underweight.", ebit: 15.1, color: "#6B7280" },
  { year: "2016", event: "Kraft-Heinz Takeover Attempt", note: "Unilever rejects $143B hostile bid from Kraft-Heinz backed by Buffett. Forces urgent portfolio review.", ebit: 15.6, color: "#F87171" },
  { year: "2017", event: "Connected 4 Growth", note: "C4G transformation plan — 6,000 job cuts, €6B cost savings target. Polman doubles down on purpose-led brands.", ebit: 16.4, color: "#FBBF24" },
  { year: "2018", event: "Spreads Divested for €6.8B", note: "Unilever sells Spreads (Flora, Becel) to KKR. HQ unification in London fails after shareholder pushback.", ebit: 16.2, color: "#FBBF24" },
  { year: "2019", event: "Jope Leadership + Future Fit", note: "Alan Jope becomes CEO. 'Future Fit' strategy: divest 300+ SKUs, focus on 28 Power Brands. ESG leadership push.", ebit: 16.8, color: "#3B82F6" },
  { year: "2020", event: "Covid Revenue -2.4%, ESG Surge", note: "Out-of-home channels collapse hits Knorr & Ben & Jerry's. E-commerce +60%. ESG index placement grows.", ebit: 16.5, color: "#F87171" },
  { year: "2021", event: "Compass Strategy Launch", note: "Portfolio reshaping: Beauty & Wellbeing becomes largest growth division. Acquires Nutrafol, Liquid I.V.", ebit: 16.9, color: "#34D399" },
  { year: "2022", event: "€670M Efficiency + GSK Bid Fails", note: "Failed £50B bid for GSK Consumer Health. Revenue +€7.6B driven by pricing; significant brand count rationalisation.", ebit: 13.8, color: "#F87171" },
  { year: "2023", event: "Hein Schumacher CEO — Volume Growth Mandate", note: "New CEO: results-first culture. Ice Cream separation announced. USG target revised to >3%. EBIT pressure from commodity costs.", ebit: 16.1, color: "#818CF8" },
  { year: "2024", event: "Power Brands Acceleration + Ice Cream Transition", note: "30 Power Brands deliver 75%+ of revenue. Gross margin +280bps to 45.0% — decade high. Underlying operating margin 18.4%. ROIC 18.1%. Ice Cream (Magnum, Ben & Jerry's) separation in progress.", ebit: 18.4, color: "#34D399" },
];

// ── 12-AXIS COMPETITOR RADAR (Nestlé · Unilever · P&G only) ─────────────────
export const COMPETITOR_RADAR_12 = [
  { axis: "Market Share",          Unilever: 72, PG: 88, Nestle: 71 },
  { axis: "Brand Power",           Unilever: 85, PG: 82, Nestle: 76 },
  { axis: "Innovation Speed",      Unilever: 74, PG: 86, Nestle: 78 },
  { axis: "ESG Leadership",        Unilever: 91, PG: 74, Nestle: 62 },
  { axis: "Digital Maturity",      Unilever: 78, PG: 85, Nestle: 72 },
  { axis: "Profitability",         Unilever: 68, PG: 85, Nestle: 76 },
  { axis: "R&D Investment",        Unilever: 70, PG: 88, Nestle: 74 },
  { axis: "Emerging Markets",      Unilever: 88, PG: 74, Nestle: 72 },
  { axis: "Premium Portfolio",     Unilever: 74, PG: 80, Nestle: 86 },
  { axis: "D2C Capability",        Unilever: 62, PG: 76, Nestle: 58 },
  { axis: "Consumer Trust",        Unilever: 82, PG: 80, Nestle: 78 },
  { axis: "Supply Chain Resilience", Unilever: 76, PG: 86, Nestle: 80 },
];

// Keep legacy 6-axis for backward compatibility
export const COMPETITOR_RADAR = [
  { axis: "Market Share",    Unilever: 72, PG: 88, Nestle: 71 },
  { axis: "Brand Power",     Unilever: 85, PG: 82, Nestle: 76 },
  { axis: "Innovation",      Unilever: 74, PG: 86, Nestle: 78 },
  { axis: "Sustainability",  Unilever: 91, PG: 74, Nestle: 62 },
  { axis: "Digital Maturity",Unilever: 78, PG: 85, Nestle: 72 },
  { axis: "Profitability",   Unilever: 68, PG: 85, Nestle: 76 },
];

// ── COMPETITOR STRATEGIC TIMELINE (2015–2025) ────────────────────────────────
export const COMPETITOR_TIMELINE = [
  { year: "2015", unilever: "Spreads divestiture debate begins", pg: "Beauty segment split prep", nestle: "Nestlé Health Science expansion" },
  { year: "2016", unilever: "Rejects $143B KHC hostile bid", pg: "Duracell sold to Berkshire", nestle: "Acquires Garden of Life" },
  { year: "2017", unilever: "C4G: 6,000 jobs cut, €6B savings", pg: "Acquires First Aid Beauty", nestle: "Sells US confectionery for $2.8B" },
  { year: "2018", unilever: "Spreads sold to KKR €6.8B", pg: "Acquires Merck Consumer Health", nestle: "Acquires Atrium Innovations" },
  { year: "2019", unilever: "Jope era — Future Fit, 28 Power Brands", pg: "Gillette $8B write-down", nestle: "Sells Skin Health to EQT €10.2B" },
  { year: "2020", unilever: "Covid -2.4% rev, e-com +60%", pg: "18 brands sold, portfolio focus", nestle: "Purina PetCare becomes #1 division" },
  { year: "2021", unilever: "Nutrafol + Liquid I.V. acquired", pg: "D2C acceleration push", nestle: "Nespresso reaches $3B revenue" },
  { year: "2022", unilever: "GSK bid fails; €670M efficiency plan", pg: "Pampers premium push in China", nestle: "Acquires Bountiful nutrition assets" },
  { year: "2023", unilever: "Schumacher CEO; Ice Cream separation", pg: "SK-II struggles in China -8%", nestle: "CEO Mark Schneider replaced" },
  { year: "2024", unilever: "30 Power Brands 75%+ revenue; Growth Action Plan", pg: "Organic growth slowdown +3%", nestle: "Full-year revenue misses — shares -26%" },
];

export const AI_ALERTS = [
  { level: "Critical", brand: "Lipton", metric: "USG %", value: -0.8, message: "Organic growth turned negative. Cold brew and functional drinks are cannibalizing core tea occasions. Immediate portfolio response needed.", action: "Launch Lipton Iced Tea Sport + Wellness sub-range within 90 days." },
  { level: "Warning", brand: "Lux", metric: "Funnel Conversion", value: "39%", message: "Consideration-to-preference conversion dropped 14 pts vs prior year. Brand aging signal among 18-34 segment detected.", action: "Accelerate Lux Modern Glamour repositioning campaign Q3." },
  { level: "Warning", brand: "TRESemmé", metric: "NPS Score", value: 44, message: "NPS 18 pts below category average. Competitive products from Pantene and Garnier outperforming on perceived innovation.", action: "Launch TRESemmé Studio Exclusives + salon partnership activations." },
  { level: "Opportunity", brand: "Hellmann's", metric: "USG %", value: 8.4, message: "Fastest organic growth in Foods segment. Plant-based mayo trial rates 3× category average. Momentum window open for 12 months.", action: "Accelerate Hellmann's Vegan range into 15 new markets." },
  { level: "Opportunity", brand: "Dove", metric: "Z-Gen Resonance", value: 68, message: "Authentic beauty index highest in category. TikTok engagement rate 2.4× vs benchmark. Viral potential untapped.", action: "Commission 200 micro-creators for Dove Real Beauty Challenge." },
  { level: "Critical", brand: "Omo/Persil", metric: "Private Label Delta", value: "-4.2%", message: "Share gap to private label narrowed by 4.2pts in 6 months across DE, FR, UK. Efficacy differentiation under pressure.", action: "Relaunch Concentrated Omo with carbon-neutral certification as premium anchor." },
];
