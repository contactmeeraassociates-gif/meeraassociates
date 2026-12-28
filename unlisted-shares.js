/**
 * MEERA ASSOCIATES - UNLISTED SHARES DIRECTORY
 * Official Directory Sequence (#1 to #99)
 * Source: Official Meera Associates Directory
 * Official Directory • All trades subject to confirmation
 */

document.addEventListener('DOMContentLoaded', () => {
    // 99 UNLISTED COMPANIES DATA IN EXACT OFFICIAL PRICE LIST SEQUENCE
    const companiesData = [
        {
            id: 'pxil',
            seqNo: 1,
            name: 'Power Exchange India Limited (PXIL)',
            shortName: 'PXIL',
            isin: 'INE03N601010',
            category: 'Energy',
            industry: 'Electronic Platform for Power Trading',
            logo: 'assets/images/company-logos/power-exchange-india-limited-pxil.jpg',
            about: 'Meera Associates is a trusted facilitator for Power Exchange India Limited (PXIL) Unlisted Shares. Official Scrip #1 in the Official Directory with ISIN INE03N601010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03N601010', 'Official Scrip: #1', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Power Exchange India Limited (PXIL), operating in the Electronic Platform for Power Trading sector. All trades subject to confirmation.'
        },
        {
            id: 'ncdex',
            seqNo: 2,
            name: 'National Commodity & Derivatives Exchange Ltd (NCDEX)',
            shortName: 'NCDEX',
            isin: 'INE127G01010',
            category: 'Financial Services',
            industry: 'Commodity Exchange & Derivatives',
            logo: 'assets/images/company-logos/national-commodity-and-derivatives-exchange-ltd-ncdex.jpg',
            about: 'Meera Associates is a trusted facilitator for National Commodity & Derivatives Exchange Ltd (NCDEX) Unlisted Shares. Official Scrip #2 in the Official Directory with ISIN INE127G01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE127G01010', 'Official Scrip: #2', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for National Commodity & Derivatives Exchange Ltd (NCDEX), operating in the Commodity Exchange & Derivatives sector. All trades subject to confirmation.'
        },
        {
            id: 'sterlite-electric',
            seqNo: 3,
            name: 'Sterlite Electric Ltd (Sterlite Power)',
            shortName: 'Sterlite Power',
            isin: 'INE110V01015',
            category: 'Energy',
            industry: 'Power Transmission Infrastructure',
            logo: 'assets/images/company-logos/sterlite-electric-ltd-sterlite-power.jpg',
            about: 'Meera Associates is a trusted facilitator for Sterlite Electric Ltd (Sterlite Power) Unlisted Shares. Official Scrip #3 in the Official Directory with ISIN INE110V01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE110V01015', 'Official Scrip: #3', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Sterlite Electric Ltd (Sterlite Power), operating in the Power Transmission Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'nerl',
            seqNo: 4,
            name: 'National E-Repository Ltd (NeRL)',
            shortName: 'NeRL',
            isin: 'INE878X01013',
            category: 'Financial Services',
            industry: 'Electronic Warehouse Receipts',
            logo: 'assets/images/company-logos/national-e-repository-ltd-nerl.jpg',
            about: 'Meera Associates is a trusted facilitator for National E-Repository Ltd (NeRL) Unlisted Shares. Official Scrip #4 in the Official Directory with ISIN INE878X01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE878X01013', 'Official Scrip: #4', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for National E-Repository Ltd (NeRL), operating in the Electronic Warehouse Receipts sector. All trades subject to confirmation.'
        },
        {
            id: 'anugraha',
            seqNo: 5,
            name: 'Anugraha Valve Casting Ltd',
            shortName: 'Anugraha Valve',
            isin: 'INE629Z01015',
            category: 'Manufacturing',
            industry: 'Industrial Valve Castings & Steel Foundries',
            logo: 'assets/images/company-logos/anugraha-valve-casting-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Anugraha Valve Casting Ltd Unlisted Shares. Official Scrip #5 in the Official Directory with ISIN INE629Z01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE629Z01015', 'Official Scrip: #5', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Anugraha Valve Casting Ltd, operating in the Industrial Valve Castings & Steel Foundries sector. All trades subject to confirmation.'
        },
        {
            id: 'rrp-s4e',
            seqNo: 7,
            name: 'RRP S4E Innovation',
            shortName: 'RRP S4E',
            isin: 'INE09FT01019',
            category: 'Technology',
            industry: 'Military Electro-Optics & Night Vision',
            logo: 'assets/images/company-logos/rrp-s4e-innovation.jpg',
            about: 'Meera Associates is a trusted facilitator for RRP S4E Innovation Unlisted Shares. Official Scrip #7 in the Official Directory with ISIN INE09FT01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE09FT01019', 'Official Scrip: #7', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for RRP S4E Innovation, operating in the Military Electro-Optics & Night Vision sector. All trades subject to confirmation.'
        },
        {
            id: 'goodluck-defence',
            seqNo: 8,
            name: 'Good Luck Defence & Aerospace Ltd',
            shortName: 'Goodluck Defence',
            isin: 'INE0S7401019',
            category: 'Manufacturing',
            industry: 'Defense Forgings & Missile Components',
            logo: 'assets/images/company-logos/good-luck-defence-and-aerospace-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Good Luck Defence & Aerospace Ltd Unlisted Shares. Official Scrip #8 in the Official Directory with ISIN INE0S7401019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0S7401019', 'Official Scrip: #8', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Good Luck Defence & Aerospace Ltd, operating in the Defense Forgings & Missile Components sector. All trades subject to confirmation.'
        },
        {
            id: 'rite-water',
            seqNo: 9,
            name: 'Rite Water Solutions (India) Limited',
            shortName: 'Rite Water',
            isin: 'INE235Q01028',
            category: 'Infrastructure',
            industry: 'Rural Drinking Water & Electrodialysis',
            logo: 'assets/images/company-logos/rite-water-solutions-india-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Rite Water Solutions (India) Limited Unlisted Shares. Official Scrip #9 in the Official Directory with ISIN INE235Q01028. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE235Q01028', 'Official Scrip: #9', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Rite Water Solutions (India) Limited, operating in the Rural Drinking Water & Electrodialysis sector. All trades subject to confirmation.'
        },
        {
            id: 'greenzo',
            seqNo: 11,
            name: 'Greenzo Energy India Ltd',
            shortName: 'Greenzo Energy',
            isin: 'INE0OA401013',
            category: 'Energy',
            industry: 'Hydrogen Electrolyzers & Solar EPC',
            logo: 'assets/images/company-logos/greenzo-energy-india-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Greenzo Energy India Ltd Unlisted Shares. Official Scrip #11 in the Official Directory with ISIN INE0OA401013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0OA401013', 'Official Scrip: #11', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Greenzo Energy India Ltd, operating in the Hydrogen Electrolyzers & Solar EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'incred-capital',
            seqNo: 12,
            name: 'InCred Capital Financial Services Ltd',
            shortName: 'InCred Capital',
            isin: 'INE01WI01014',
            category: 'Financial Services',
            industry: 'Investment Banking, Wealth & Equities',
            logo: 'assets/images/company-logos/incred-capital-financial-services-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for InCred Capital Financial Services Ltd Unlisted Shares. Official Scrip #12 in the Official Directory with ISIN INE01WI01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01WI01014', 'Official Scrip: #12', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for InCred Capital Financial Services Ltd, operating in the Investment Banking, Wealth & Equities sector. All trades subject to confirmation.'
        },
        {
            id: 'msei',
            seqNo: 13,
            name: 'Metropolitan Stock Exchange of India Ltd (MSE)',
            shortName: 'MSEI',
            isin: 'INE312K01010',
            category: 'Financial Services',
            industry: 'Stock & Derivatives Exchange',
            logo: 'assets/images/company-logos/metropolitan-stock-exchange-of-india-ltd-mse.jpg',
            about: 'Meera Associates is a trusted facilitator for Metropolitan Stock Exchange of India Ltd (MSE) Unlisted Shares. Official Scrip #13 in the Official Directory with ISIN INE312K01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE312K01010', 'Official Scrip: #13', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Metropolitan Stock Exchange of India Ltd (MSE), operating in the Stock & Derivatives Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'motilal-oswal-hf',
            seqNo: 14,
            name: 'Motilal Oswal Home Finance Ltd',
            shortName: 'Motilal Oswal HF',
            isin: 'INE658R01011',
            category: 'Financial Services',
            industry: 'Housing Finance & Mortgage Loans',
            logo: 'assets/images/company-logos/motilal-oswal-home-finance-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Motilal Oswal Home Finance Ltd Unlisted Shares. Official Scrip #14 in the Official Directory with ISIN INE658R01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE658R01011', 'Official Scrip: #14', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Motilal Oswal Home Finance Ltd, operating in the Housing Finance & Mortgage Loans sector. All trades subject to confirmation.'
        },
        {
            id: 'hpx',
            seqNo: 16,
            name: 'Hindustan Power Exchange Ltd (HPX)',
            shortName: 'HPX',
            isin: 'INE07WD01012',
            category: 'Energy',
            industry: 'Power Trading & Electricity Exchange',
            logo: 'assets/images/company-logos/hindustan-power-exchange-ltd-hpx.jpg',
            about: 'Meera Associates is a trusted facilitator for Hindustan Power Exchange Ltd (HPX) Unlisted Shares. Official Scrip #16 in the Official Directory with ISIN INE07WD01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE07WD01012', 'Official Scrip: #16', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Hindustan Power Exchange Ltd (HPX), operating in the Power Trading & Electricity Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'sterlite-grid-5',
            seqNo: 18,
            name: 'Sterlite Grid 5 Ltd',
            shortName: 'Sterlite Grid 5',
            isin: 'INE03QT01027',
            category: 'Infrastructure',
            industry: 'Power Transmission Grid Projects',
            logo: 'assets/images/company-logos/sterlite-grid-5-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Sterlite Grid 5 Ltd Unlisted Shares. Official Scrip #18 in the Official Directory with ISIN INE03QT01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03QT01027', 'Official Scrip: #18', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Sterlite Grid 5 Ltd, operating in the Power Transmission Grid Projects sector. All trades subject to confirmation.'
        },
        {
            id: 'trl-krosaki',
            seqNo: 19,
            name: 'TRL Krosaki Refractories Ltd',
            shortName: 'TRL Krosaki',
            isin: 'INE012L01014',
            category: 'Manufacturing',
            industry: 'Refractories for Steel & Glass Industries',
            logo: 'assets/images/company-logos/trl-krosaki-refractories-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for TRL Krosaki Refractories Ltd Unlisted Shares. Official Scrip #19 in the Official Directory with ISIN INE012L01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE012L01014', 'Official Scrip: #19', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for TRL Krosaki Refractories Ltd, operating in the Refractories for Steel & Glass Industries sector. All trades subject to confirmation.'
        },
        {
            id: 'hella-infra',
            seqNo: 20,
            name: 'Hella Infra Market (Infra.Market)',
            shortName: 'Infra.Market',
            isin: 'INE06E501010',
            category: 'Infrastructure',
            industry: 'B2B Construction Supply & Concrete Materials',
            logo: 'assets/images/company-logos/hella-infra-market-infra-market.jpg',
            about: 'Meera Associates is a trusted facilitator for Hella Infra Market (Infra.Market) Unlisted Shares. Official Scrip #20 in the Official Directory with ISIN INE06E501010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE06E501010', 'Official Scrip: #20', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Hella Infra Market (Infra.Market), operating in the B2B Construction Supply & Concrete Materials sector. All trades subject to confirmation.'
        },
        {
            id: 'ppfas',
            seqNo: 22,
            name: 'Parag Parikh Financial Advisory Services Ltd (PPFAS)',
            shortName: 'PPFAS',
            isin: 'INE0FGC01012',
            category: 'Financial Services',
            industry: 'Asset Management & Financial Advisory',
            logo: 'assets/images/company-logos/parag-parikh-financial-advisory-services-ltd-ppfas.jpg',
            about: 'Meera Associates is a trusted facilitator for Parag Parikh Financial Advisory Services Ltd (PPFAS) Unlisted Shares. Official Scrip #22 in the Official Directory with ISIN INE0FGC01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0FGC01012', 'Official Scrip: #22', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Parag Parikh Financial Advisory Services Ltd (PPFAS), operating in the Asset Management & Financial Advisory sector. All trades subject to confirmation.'
        },
        {
            id: 'indofil',
            seqNo: 23,
            name: 'Indofil Industries Ltd',
            shortName: 'Indofil',
            isin: 'INE071I01016',
            category: 'Manufacturing',
            industry: 'Agrochemicals & Crop Protection',
            logo: 'assets/images/company-logos/indofil-industries-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Indofil Industries Ltd Unlisted Shares. Official Scrip #23 in the Official Directory with ISIN INE071I01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE071I01016', 'Official Scrip: #23', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Indofil Industries Ltd, operating in the Agrochemicals & Crop Protection sector. All trades subject to confirmation.'
        },
        {
            id: 'polymatech',
            seqNo: 24,
            name: 'Polymatech Electronics Ltd',
            shortName: 'Polymatech',
            isin: 'INE0OLN01029',
            category: 'Technology',
            industry: 'Semiconductor Chip Design & Opto-Packaging',
            logo: 'assets/images/company-logos/polymatech-electronics-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Polymatech Electronics Ltd Unlisted Shares. Official Scrip #24 in the Official Directory with ISIN INE0OLN01029. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0OLN01029', 'Official Scrip: #24', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Polymatech Electronics Ltd, operating in the Semiconductor Chip Design & Opto-Packaging sector. All trades subject to confirmation.'
        },
        {
            id: 'taparia-tools',
            seqNo: 25,
            name: 'Taparia Tools Ltd',
            shortName: 'Taparia Tools',
            isin: 'INE614R01014',
            category: 'Manufacturing',
            industry: 'Precision Hand Tools, Pliers & Wrenches',
            logo: 'assets/images/company-logos/taparia-tools-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Taparia Tools Ltd Unlisted Shares. Official Scrip #25 in the Official Directory with ISIN INE614R01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE614R01014', 'Official Scrip: #25', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Taparia Tools Ltd, operating in the Precision Hand Tools, Pliers & Wrenches sector. All trades subject to confirmation.'
        },
        {
            id: 'pharmeasy',
            seqNo: 27,
            name: 'PharmEasy (API Holdings Pvt Ltd)',
            shortName: 'PharmEasy',
            isin: 'INE0DJ201029',
            category: 'Healthcare',
            industry: 'Digital Healthcare & Online Pharmacy',
            logo: 'assets/images/company-logos/pharmeasy-api-holdings-pvt-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for PharmEasy (API Holdings Pvt Ltd) Unlisted Shares. Official Scrip #27 in the Official Directory with ISIN INE0DJ201029. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0DJ201029', 'Official Scrip: #27', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for PharmEasy (API Holdings Pvt Ltd), operating in the Digital Healthcare & Online Pharmacy sector. All trades subject to confirmation.'
        },
        {
            id: 'nayara-energy',
            seqNo: 28,
            name: 'Nayara Energy Ltd',
            shortName: 'Nayara Energy',
            isin: 'INE011A01019',
            category: 'Energy',
            industry: 'Oil Refining & Fuel Retail',
            logo: 'assets/images/company-logos/nayara-energy-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Nayara Energy Ltd Unlisted Shares. Official Scrip #28 in the Official Directory with ISIN INE011A01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE011A01019', 'Official Scrip: #28', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Nayara Energy Ltd, operating in the Oil Refining & Fuel Retail sector. All trades subject to confirmation.'
        },
        {
            id: 'igx',
            seqNo: 29,
            name: 'Indian Gas Exchange Ltd (IGX)',
            shortName: 'IGX',
            isin: 'INE0BI301012',
            category: 'Energy',
            industry: 'Natural Gas Hub & Automated Exchange',
            logo: 'assets/images/company-logos/indian-gas-exchange-ltd-igx.jpg',
            about: 'Meera Associates is a trusted facilitator for Indian Gas Exchange Ltd (IGX) Unlisted Shares. Official Scrip #29 in the Official Directory with ISIN INE0BI301012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0BI301012', 'Official Scrip: #29', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Indian Gas Exchange Ltd (IGX), operating in the Natural Gas Hub & Automated Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'care-health',
            seqNo: 30,
            name: 'Care Health Insurance Ltd',
            shortName: 'Care Health',
            isin: 'INE119J01011',
            category: 'Financial Services',
            industry: 'Health Insurance & Underwriting',
            logo: 'assets/images/company-logos/care-health-insurance-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Care Health Insurance Ltd Unlisted Shares. Official Scrip #30 in the Official Directory with ISIN INE119J01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE119J01011', 'Official Scrip: #30', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Care Health Insurance Ltd, operating in the Health Insurance & Underwriting sector. All trades subject to confirmation.'
        },
        {
            id: 'hero-fincorp',
            seqNo: 31,
            name: 'Hero FinCorp Ltd',
            shortName: 'Hero FinCorp',
            isin: 'INE957N01016',
            category: 'Financial Services',
            industry: 'Retail Lending, MSME Loans & NBFC',
            logo: 'assets/images/company-logos/hero-fincorp-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Hero FinCorp Ltd Unlisted Shares. Official Scrip #31 in the Official Directory with ISIN INE957N01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE957N01016', 'Official Scrip: #31', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Hero FinCorp Ltd, operating in the Retail Lending, MSME Loans & NBFC sector. All trades subject to confirmation.'
        },
        {
            id: 'mohan-meakin',
            seqNo: 32,
            name: 'Mohan Meakin Ltd (Breweries)',
            shortName: 'Mohan Meakin',
            isin: 'INE136D01018',
            category: 'Consumer',
            industry: 'Heritage Alcoholic Beverages & Juices',
            logo: 'assets/images/company-logos/mohan-meakin-ltd-breweries.jpg',
            about: 'Meera Associates is a trusted facilitator for Mohan Meakin Ltd (Breweries) Unlisted Shares. Official Scrip #32 in the Official Directory with ISIN INE136D01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE136D01018', 'Official Scrip: #32', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Mohan Meakin Ltd (Breweries), operating in the Heritage Alcoholic Beverages & Juices sector. All trades subject to confirmation.'
        },
        {
            id: 'frick-india',
            seqNo: 33,
            name: 'Frick India Ltd',
            shortName: 'Frick India',
            isin: 'INE499C01012',
            category: 'Manufacturing',
            industry: 'Industrial Refrigeration Equipment',
            logo: 'assets/images/company-logos/frick-india-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Frick India Ltd Unlisted Shares. Official Scrip #33 in the Official Directory with ISIN INE499C01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE499C01012', 'Official Scrip: #33', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Frick India Ltd, operating in the Industrial Refrigeration Equipment sector. All trades subject to confirmation.'
        },
        {
            id: 'hdfc-securities',
            seqNo: 34,
            name: 'HDFC Securities Pvt. Ltd.',
            shortName: 'HDFC Securities',
            isin: 'INE700G01014',
            category: 'Financial Services',
            industry: 'Equity Broking & Wealth Distribution',
            logo: 'assets/images/company-logos/hdfc-securities-pvt-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for HDFC Securities Pvt. Ltd. Unlisted Shares. Official Scrip #34 in the Official Directory with ISIN INE700G01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE700G01014', 'Official Scrip: #34', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for HDFC Securities Pvt. Ltd., operating in the Equity Broking & Wealth Distribution sector. All trades subject to confirmation.'
        },
        {
            id: 'ncl-buildtek',
            seqNo: 36,
            name: 'NCL Buildtek Ltd',
            shortName: 'NCL Buildtek',
            isin: 'INE243S01010',
            category: 'Manufacturing',
            industry: 'UPVC Windows, Doors & Construction Materials',
            logo: 'assets/images/company-logos/ncl-buildtek-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for NCL Buildtek Ltd Unlisted Shares. Official Scrip #36 in the Official Directory with ISIN INE243S01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE243S01010', 'Official Scrip: #36', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for NCL Buildtek Ltd, operating in the UPVC Windows, Doors & Construction Materials sector. All trades subject to confirmation.'
        },
        {
            id: 'csk',
            seqNo: 37,
            name: 'Chennai Super Kings Cricket Ltd (CSK)',
            shortName: 'CSK',
            isin: 'INE852S01026',
            category: 'Consumer',
            industry: 'Sports Entertainment & IPL Franchise',
            logo: 'assets/images/company-logos/chennai-super-kings-cricket-ltd-csk.jpg',
            about: 'Meera Associates is a trusted facilitator for Chennai Super Kings Cricket Ltd (CSK) Unlisted Shares. Official Scrip #37 in the Official Directory with ISIN INE852S01026. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE852S01026', 'Official Scrip: #37', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Chennai Super Kings Cricket Ltd (CSK), operating in the Sports Entertainment & IPL Franchise sector. All trades subject to confirmation.'
        },
        {
            id: 'bira91',
            seqNo: 38,
            name: 'B9 Bira Beverages Private Limited',
            shortName: 'Bira 91',
            isin: 'INE833U01014',
            category: 'Consumer',
            industry: 'Craft Beer Brands & Modern FMCG',
            logo: 'assets/images/company-logos/b9-bira-beverages-private-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for B9 Bira Beverages Private Limited Unlisted Shares. Official Scrip #38 in the Official Directory with ISIN INE833U01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE833U01014', 'Official Scrip: #38', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for B9 Bira Beverages Private Limited, operating in the Craft Beer Brands & Modern FMCG sector. All trades subject to confirmation.'
        },
        {
            id: 'merino',
            seqNo: 39,
            name: 'Merino Industries Ltd',
            shortName: 'Merino',
            isin: 'INE662B01017',
            category: 'Manufacturing',
            industry: 'Decorative High-Pressure Laminates',
            logo: 'assets/images/company-logos/merino-industries-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Merino Industries Ltd Unlisted Shares. Official Scrip #39 in the Official Directory with ISIN INE662B01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE662B01017', 'Official Scrip: #39', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Merino Industries Ltd, operating in the Decorative High-Pressure Laminates sector. All trades subject to confirmation.'
        },
        {
            id: 'mkcl',
            seqNo: 40,
            name: 'Maharashtra Knowledge Corporation Limited (MKCL)',
            shortName: 'MKCL',
            isin: 'INE03KR01016',
            category: 'Technology',
            industry: 'Educational Frameworks & E-Governance',
            logo: 'assets/images/company-logos/maharashtra-knowledge-corporation-limited-mkcl.jpg',
            about: 'Meera Associates is a trusted facilitator for Maharashtra Knowledge Corporation Limited (MKCL) Unlisted Shares. Official Scrip #40 in the Official Directory with ISIN INE03KR01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03KR01016', 'Official Scrip: #40', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Maharashtra Knowledge Corporation Limited (MKCL), operating in the Educational Frameworks & E-Governance sector. All trades subject to confirmation.'
        },
        {
            id: 'capgemini',
            seqNo: 41,
            name: 'Capgemini Technology Services India Ltd',
            shortName: 'Capgemini India',
            isin: 'INE177B01032',
            category: 'Technology',
            industry: 'Global IT Services & Cloud Modernization',
            logo: 'assets/images/company-logos/capgemini-technology-services-india-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Capgemini Technology Services India Ltd Unlisted Shares. Official Scrip #41 in the Official Directory with ISIN INE177B01032. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE177B01032', 'Official Scrip: #41', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Capgemini Technology Services India Ltd, operating in the Global IT Services & Cloud Modernization sector. All trades subject to confirmation.'
        },
        {
            id: 'cial',
            seqNo: 42,
            name: 'Cochin International Airport Ltd (CIAL)',
            shortName: 'CIAL',
            isin: 'INE02KH01019',
            category: 'Infrastructure',
            industry: 'Airport Operations & 100% Solar Power',
            logo: 'assets/images/company-logos/cochin-international-airport-ltd-cial.webp',
            about: 'Meera Associates is a trusted facilitator for Cochin International Airport Ltd (CIAL) Unlisted Shares. Official Scrip #42 in the Official Directory with ISIN INE02KH01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02KH01019', 'Official Scrip: #42', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Cochin International Airport Ltd (CIAL), operating in the Airport Operations & 100% Solar Power sector. All trades subject to confirmation.'
        },
        {
            id: 'utkarsh-core',
            seqNo: 44,
            name: 'Utkarsh Core Invest',
            shortName: 'Utkarsh Core',
            isin: 'INE396P01012',
            category: 'Financial Services',
            industry: 'Banking Holding Company for Utkarsh SFB',
            logo: 'assets/images/company-logos/utkarsh-core-invest.jpg',
            about: 'Meera Associates is a trusted facilitator for Utkarsh Core Invest Unlisted Shares. Official Scrip #44 in the Official Directory with ISIN INE396P01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE396P01012', 'Official Scrip: #44', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Utkarsh Core Invest, operating in the Banking Holding Company for Utkarsh SFB sector. All trades subject to confirmation.'
        },
        {
            id: 'indian-potash',
            seqNo: 45,
            name: 'Indian Potash Ltd',
            shortName: 'Indian Potash',
            isin: 'INE863S01015',
            category: 'Manufacturing',
            industry: 'Potassic Fertilizers & Agricultural Minerals',
            logo: 'assets/images/company-logos/indian-potash-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Indian Potash Ltd Unlisted Shares. Official Scrip #45 in the Official Directory with ISIN INE863S01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE863S01015', 'Official Scrip: #45', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Indian Potash Ltd, operating in the Potassic Fertilizers & Agricultural Minerals sector. All trades subject to confirmation.'
        },
        {
            id: 'versuni',
            seqNo: 46,
            name: 'Versuni',
            shortName: 'Versuni',
            isin: 'INE0FO801019',
            category: 'Consumer',
            industry: 'Domestic Small Appliances & Kitchen Care',
            logo: 'assets/images/company-logos/versuni.jpg',
            about: 'Meera Associates is a trusted facilitator for Versuni Unlisted Shares. Official Scrip #46 in the Official Directory with ISIN INE0FO801019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0FO801019', 'Official Scrip: #46', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Versuni, operating in the Domestic Small Appliances & Kitchen Care sector. All trades subject to confirmation.'
        },
        {
            id: 'assam-carbon',
            seqNo: 47,
            name: 'Assam Carbon Products Ltd',
            shortName: 'Assam Carbon',
            isin: 'INE496C01018',
            category: 'Manufacturing',
            industry: 'Carbon Brushes & Mechanical Carbon',
            logo: 'assets/images/company-logos/assam-carbon-products-ltd.webp',
            about: 'Meera Associates is a trusted facilitator for Assam Carbon Products Ltd Unlisted Shares. Official Scrip #47 in the Official Directory with ISIN INE496C01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE496C01018', 'Official Scrip: #47', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Assam Carbon Products Ltd, operating in the Carbon Brushes & Mechanical Carbon sector. All trades subject to confirmation.'
        },
        {
            id: 'goodluck-green',
            seqNo: 48,
            name: 'Goodluck Green Energy Limited',
            shortName: 'Goodluck Green',
            isin: 'INE14Z701011',
            category: 'Energy',
            industry: 'Solar Energy & Renewable Infrastructure',
            logo: 'assets/images/company-logos/goodluck-green-energy-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Goodluck Green Energy Limited Unlisted Shares. Official Scrip #48 in the Official Directory with ISIN INE14Z701011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE14Z701011', 'Official Scrip: #48', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Goodluck Green Energy Limited, operating in the Solar Energy & Renewable Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'philips-india',
            seqNo: 54,
            name: 'Philips India Ltd',
            shortName: 'Philips India',
            isin: 'INE319A01016',
            category: 'Consumer',
            industry: 'Health Technology & Personal Care',
            logo: 'assets/images/company-logos/philips-india-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Philips India Ltd Unlisted Shares. Official Scrip #54 in the Official Directory with ISIN INE319A01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE319A01016', 'Official Scrip: #54', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Philips India Ltd, operating in the Health Technology & Personal Care sector. All trades subject to confirmation.'
        },
        {
            id: 'martin-harris',
            seqNo: 56,
            name: 'Martin and Harris Laboratories Ltd',
            shortName: 'Martin & Harris',
            isin: 'INE03VV01015',
            category: 'Healthcare',
            industry: 'Pharmaceutical Formulations & Healthcare',
            logo: 'assets/images/company-logos/martin-and-harris-laboratories-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Martin and Harris Laboratories Ltd Unlisted Shares. Official Scrip #56 in the Official Directory with ISIN INE03VV01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03VV01015', 'Official Scrip: #56', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Martin and Harris Laboratories Ltd, operating in the Pharmaceutical Formulations & Healthcare sector. All trades subject to confirmation.'
        },
        {
            id: 'signify',
            seqNo: 58,
            name: 'Signify Innovation India Ltd',
            shortName: 'Signify India',
            isin: 'INE045U01015',
            category: 'Consumer',
            industry: 'Professional & Consumer LED Lighting',
            logo: 'assets/images/company-logos/signify-innovation-india-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Signify Innovation India Ltd Unlisted Shares. Official Scrip #58 in the Official Directory with ISIN INE045U01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE045U01015', 'Official Scrip: #58', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Signify Innovation India Ltd, operating in the Professional & Consumer LED Lighting sector. All trades subject to confirmation.'
        },
        {
            id: 'gh2-solar',
            seqNo: 60,
            name: 'GH2 Solar Ltd',
            shortName: 'GH2 Solar',
            isin: 'INE1FAE01019',
            category: 'Energy',
            industry: 'Ground-Mounted Solar Farms & Green Energy',
            logo: 'assets/images/company-logos/gh2-solar-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for GH2 Solar Ltd Unlisted Shares. Official Scrip #60 in the Official Directory with ISIN INE1FAE01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1FAE01019', 'Official Scrip: #60', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for GH2 Solar Ltd, operating in the Ground-Mounted Solar Farms & Green Energy sector. All trades subject to confirmation.'
        },
        {
            id: 'fino-paytech',
            seqNo: 62,
            name: 'Fino Pay Tech Ltd',
            shortName: 'Fino Paytech',
            isin: 'INE511I01011',
            category: 'Financial Services',
            industry: 'Biometric Banking Tech & Payment Services',
            logo: 'assets/images/company-logos/fino-pay-tech-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Fino Pay Tech Ltd Unlisted Shares. Official Scrip #62 in the Official Directory with ISIN INE511I01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE511I01011', 'Official Scrip: #62', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Fino Pay Tech Ltd, operating in the Biometric Banking Tech & Payment Services sector. All trades subject to confirmation.'
        },
        {
            id: 'roop-ultrasonix',
            seqNo: 64,
            name: 'Roop Ultrasonix Ltd',
            shortName: 'Roop Ultrasonix',
            isin: 'INE01QU01011',
            category: 'Manufacturing',
            industry: 'Ultrasonic Welding & Cleaning Equipment',
            logo: 'assets/images/company-logos/roop-ultrasonix-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Roop Ultrasonix Ltd Unlisted Shares. Official Scrip #64 in the Official Directory with ISIN INE01QU01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01QU01011', 'Official Scrip: #64', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Roop Ultrasonix Ltd, operating in the Ultrasonic Welding & Cleaning Equipment sector. All trades subject to confirmation.'
        },
        {
            id: 'lava-intl',
            seqNo: 67,
            name: 'Lava International Ltd',
            shortName: 'Lava',
            isin: 'INE745X01022',
            category: 'Technology',
            industry: 'Smartphone Hardware & EMS Manufacturing',
            logo: 'assets/images/company-logos/lava-international-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Lava International Ltd Unlisted Shares. Official Scrip #67 in the Official Directory with ISIN INE745X01022. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE745X01022', 'Official Scrip: #67', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Lava International Ltd, operating in the Smartphone Hardware & EMS Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'inox-leasing',
            seqNo: 72,
            name: 'Inox Leasing & Finance Ltd',
            shortName: 'Inox Leasing',
            isin: 'INE608E01014',
            category: 'Financial Services',
            industry: 'Investment Holding & Financial Operations',
            logo: 'assets/images/company-logos/inox-leasing-and-finance-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Inox Leasing & Finance Ltd Unlisted Shares. Official Scrip #72 in the Official Directory with ISIN INE608E01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE608E01014', 'Official Scrip: #72', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Inox Leasing & Finance Ltd, operating in the Investment Holding & Financial Operations sector. All trades subject to confirmation.'
        },
        {
            id: 'kannur-airport',
            seqNo: 73,
            name: 'Kannur International Airport Ltd',
            shortName: 'Kannur Airport',
            isin: 'INE02Y401013',
            category: 'Infrastructure',
            industry: 'Greenfield International Airport Terminal',
            logo: 'assets/images/company-logos/kannur-international-airport-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Kannur International Airport Ltd Unlisted Shares. Official Scrip #73 in the Official Directory with ISIN INE02Y401013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02Y401013', 'Official Scrip: #73', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Kannur International Airport Ltd, operating in the Greenfield International Airport Terminal sector. All trades subject to confirmation.'
        },
        {
            id: 'zepto',
            seqNo: 76,
            name: 'Zepto Ltd',
            shortName: 'Zepto',
            isin: 'INE143401029',
            category: 'Technology',
            industry: 'Quick-Commerce & Dark-Store Logistics',
            logo: 'assets/images/company-logos/zepto-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Zepto Ltd Unlisted Shares. Official Scrip #76 in the Official Directory with ISIN INE143401029. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE143401029', 'Official Scrip: #76', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Zepto Ltd, operating in the Quick-Commerce & Dark-Store Logistics sector. All trades subject to confirmation.'
        },
        {
            id: 'boat',
            seqNo: 77,
            name: 'Imagine Marketing Limited (boAt)',
            shortName: 'boAt',
            isin: 'INE03AV01027',
            category: 'Consumer',
            industry: 'Earwear, Smartwatches & Lifestyle Audio',
            logo: 'assets/images/company-logos/imagine-marketing-limited-boat.jpg',
            about: 'Meera Associates is a trusted facilitator for Imagine Marketing Limited (boAt) Unlisted Shares. Official Scrip #77 in the Official Directory with ISIN INE03AV01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03AV01027', 'Official Scrip: #77', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Imagine Marketing Limited (boAt), operating in the Earwear, Smartwatches & Lifestyle Audio sector. All trades subject to confirmation.'
        },
        {
            id: 'onix-renewable',
            seqNo: 79,
            name: 'Onix Renewable Ltd',
            shortName: 'Onix Renewable',
            isin: 'INE0TG701015',
            category: 'Energy',
            industry: 'Wind, Solar IPP & Renewable Generation',
            logo: 'assets/images/company-logos/onix-renewable-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Onix Renewable Ltd Unlisted Shares. Official Scrip #79 in the Official Directory with ISIN INE0TG701015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TG701015', 'Official Scrip: #79', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Onix Renewable Ltd, operating in the Wind, Solar IPP & Renewable Generation sector. All trades subject to confirmation.'
        },
        {
            id: 'carrier-aircon',
            seqNo: 83,
            name: 'Carrier Aircon & Refrigeration Ltd',
            shortName: 'Carrier',
            isin: 'INE040I01011',
            category: 'Consumer',
            industry: 'HVAC, Air Conditioning & Cold Chain',
            logo: 'assets/images/company-logos/carrier-aircon-and-refrigeration-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Carrier Aircon & Refrigeration Ltd Unlisted Shares. Official Scrip #83 in the Official Directory with ISIN INE040I01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE040I01011', 'Official Scrip: #83', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Carrier Aircon & Refrigeration Ltd, operating in the HVAC, Air Conditioning & Cold Chain sector. All trades subject to confirmation.'
        },
        {
            id: 'muthoot-fincorp',
            seqNo: 85,
            name: 'Muthoot Fincorp Ltd',
            shortName: 'Muthoot Fincorp',
            isin: 'INE549K01025',
            category: 'Financial Services',
            industry: 'Gold Loans & Inclusive Retail Lending',
            logo: 'assets/images/company-logos/muthoot-fincorp-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Muthoot Fincorp Ltd Unlisted Shares. Official Scrip #85 in the Official Directory with ISIN INE549K01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE549K01025', 'Official Scrip: #85', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Muthoot Fincorp Ltd, operating in the Gold Loans & Inclusive Retail Lending sector. All trades subject to confirmation.'
        },
        {
            id: 'sunday-proptech',
            seqNo: 86,
            name: 'Sunday Proptech Limited',
            shortName: 'Sunday Proptech',
            isin: 'INE1DBV01024',
            category: 'Technology',
            industry: 'Digital Real Estate Tech Platforms',
            logo: 'assets/images/company-logos/sunday-proptech-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Sunday Proptech Limited Unlisted Shares. Official Scrip #86 in the Official Directory with ISIN INE1DBV01024. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1DBV01024', 'Official Scrip: #86', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Sunday Proptech Limited, operating in the Digital Real Estate Tech Platforms sector. All trades subject to confirmation.'
        },
        {
            id: 'india-gold',
            seqNo: 87,
            name: 'India Gold Metaverse Ltd',
            shortName: 'India Gold',
            isin: 'INE0TC001022',
            category: 'Technology',
            industry: 'Digital Gold Bullion & Web3 Registry',
            logo: 'assets/images/company-logos/india-gold-metaverse-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for India Gold Metaverse Ltd Unlisted Shares. Official Scrip #87 in the Official Directory with ISIN INE0TC001022. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TC001022', 'Official Scrip: #87', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for India Gold Metaverse Ltd, operating in the Digital Gold Bullion & Web3 Registry sector. All trades subject to confirmation.'
        },
        {
            id: 'kineco',
            seqNo: 89,
            name: 'Kineco Ltd',
            shortName: 'Kineco',
            isin: 'INE139Y01018',
            category: 'Manufacturing',
            industry: 'Advanced Composites, Rail & Aerospace',
            logo: 'assets/images/company-logos/kineco-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Kineco Ltd Unlisted Shares. Official Scrip #89 in the Official Directory with ISIN INE139Y01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE139Y01018', 'Official Scrip: #89', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Kineco Ltd, operating in the Advanced Composites, Rail & Aerospace sector. All trades subject to confirmation.'
        },
        {
            id: 'ask-investment',
            seqNo: 90,
            name: 'ASK Investment Managers Ltd',
            shortName: 'ASK Investment',
            isin: 'INE925L01025',
            category: 'Financial Services',
            industry: 'Discretionary PMS & Asset Management',
            logo: 'assets/images/company-logos/ask-investment-managers-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for ASK Investment Managers Ltd Unlisted Shares. Official Scrip #90 in the Official Directory with ISIN INE925L01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE925L01025', 'Official Scrip: #90', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for ASK Investment Managers Ltd, operating in the Discretionary PMS & Asset Management sector. All trades subject to confirmation.'
        },
        {
            id: 'royalcare',
            seqNo: 91,
            name: 'Royalcare Super Speciality Hospital Limited',
            shortName: 'Royal Care',
            isin: 'INE02C801010',
            category: 'Healthcare',
            industry: 'Tertiary Care Hospital & Cardiology Centers',
            logo: 'assets/images/company-logos/royalcare-super-speciality-hospital-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Royalcare Super Speciality Hospital Limited Unlisted Shares. Official Scrip #91 in the Official Directory with ISIN INE02C801010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02C801010', 'Official Scrip: #91', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Royalcare Super Speciality Hospital Limited, operating in the Tertiary Care Hospital & Cardiology Centers sector. All trades subject to confirmation.'
        },
        {
            id: 'furlenco',
            seqNo: 92,
            name: 'House of Kieraya Limited (Furlenco)',
            shortName: 'Furlenco',
            isin: 'INE467V01019',
            category: 'Consumer',
            industry: 'Furniture Rental & Lifestyle Re-Commerce',
            logo: 'assets/images/company-logos/house-of-kieraya-limited-furlenco.jpg',
            about: 'Meera Associates is a trusted facilitator for House of Kieraya Limited (Furlenco) Unlisted Shares. Official Scrip #92 in the Official Directory with ISIN INE467V01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE467V01019', 'Official Scrip: #92', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for House of Kieraya Limited (Furlenco), operating in the Furniture Rental & Lifestyle Re-Commerce sector. All trades subject to confirmation.'
        },
        {
            id: 'prisma-global',
            seqNo: 95,
            name: 'Prisma Global Limited (Prisma AI)',
            shortName: 'Prisma AI',
            isin: 'INE0B2O01014',
            category: 'Technology',
            industry: 'Computer Vision AI & Video Analytics',
            logo: 'assets/images/company-logos/prisma-global-limited-prisma-ai.jpg',
            about: 'Meera Associates is a trusted facilitator for Prisma Global Limited (Prisma AI) Unlisted Shares. Official Scrip #95 in the Official Directory with ISIN INE0B2O01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0B2O01014', 'Official Scrip: #95', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Prisma Global Limited (Prisma AI), operating in the Computer Vision AI & Video Analytics sector. All trades subject to confirmation.'
        },
        {
            id: 'veeda-clinical',
            seqNo: 96,
            name: 'Veeda Clinical Research Limited',
            shortName: 'Veeda Clinical',
            isin: 'INE01HQ01026',
            category: 'Healthcare',
            industry: 'Clinical CRO & Bioanalytical Trials',
            logo: 'assets/images/company-logos/veeda-clinical-research-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Veeda Clinical Research Limited Unlisted Shares. Official Scrip #96 in the Official Directory with ISIN INE01HQ01026. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01HQ01026', 'Official Scrip: #96', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Veeda Clinical Research Limited, operating in the Clinical CRO & Bioanalytical Trials sector. All trades subject to confirmation.'
        },
        {
            id: 'india-exposition',
            seqNo: 97,
            name: 'India Exposition Mart (IEML)',
            shortName: 'India Expo Mart',
            isin: 'INE01JH01021',
            category: 'Infrastructure',
            industry: 'MICE, International Trade Fair Infrastructure',
            logo: 'assets/images/company-logos/india-exposition-mart-ieml.jpg',
            about: 'Meera Associates is a trusted facilitator for India Exposition Mart (IEML) Unlisted Shares. Official Scrip #97 in the Official Directory with ISIN INE01JH01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01JH01021', 'Official Scrip: #97', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for India Exposition Mart (IEML), operating in the MICE, International Trade Fair Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'ikf-finance',
            seqNo: 98,
            name: 'IKF Finance Ltd',
            shortName: 'IKF Finance',
            isin: 'INE859C01033',
            category: 'Financial Services',
            industry: 'Commercial Vehicle Finance & MSME Loans',
            logo: 'assets/images/company-logos/ikf-finance-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for IKF Finance Ltd Unlisted Shares. Official Scrip #98 in the Official Directory with ISIN INE859C01033. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE859C01033', 'Official Scrip: #98', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for IKF Finance Ltd, operating in the Commercial Vehicle Finance & MSME Loans sector. All trades subject to confirmation.'
        },
        {
            id: 'gfcl-ev',
            seqNo: 100,
            name: 'GFCL EV Products Limited',
            shortName: 'GFCL EV',
            isin: 'INE0KA501014',
            category: 'Energy',
            industry: 'EV Battery Materials & Fluoropolymers',
            logo: 'assets/images/company-logos/gfcl-ev-products-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for GFCL EV Products Limited Unlisted Shares. Official Scrip #100 in the Official Directory with ISIN INE0KA501014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0KA501014', 'Official Scrip: #100', 'Sector: Energy'],
            overview: 'Leading Indian manufacturer of battery chemicals and advanced fluoropolymer materials for Lithium-ion batteries. Wholly owned subsidiary of Gujarat Fluorochemicals Limited (GFL) backed by a US$50 Million strategic investment from the International Finance Corporation (IFC).'
        },
        {
            id: 'manipal-housing',
            seqNo: 101,
            name: 'Manipal Housing Finance Syndicate Limited',
            shortName: 'Manipal Housing',
            isin: 'INE03Y801013',
            category: 'Financial Services',
            industry: 'Affordable Housing Mortgages & Term Loans',
            logo: 'assets/images/company-logos/manipal-housing-finance-syndicate-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Manipal Housing Finance Syndicate Limited Unlisted Shares. Official Scrip #101 in the Official Directory with ISIN INE03Y801013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03Y801013', 'Official Scrip: #101', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Manipal Housing Finance Syndicate Limited, operating in the Affordable Housing Mortgages & Term Loans sector. All trades subject to confirmation.'
        },
        {
            id: '63sats',
            seqNo: 102,
            name: '63SATS Cybertech Limited',
            shortName: '63SATS',
            isin: 'INE1JOJ01011',
            category: 'Technology',
            industry: 'Enterprise Cybersecurity & Threat Defense',
            logo: 'assets/images/company-logos/63sats-cybertech-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for 63SATS Cybertech Limited Unlisted Shares. Official Scrip #102 in the Official Directory with ISIN INE1JOJ01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1JOJ01011', 'Official Scrip: #102', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for 63SATS Cybertech Limited, operating in the Enterprise Cybersecurity & Threat Defense sector. All trades subject to confirmation.'
        },
        {
            id: 'berar-finance',
            seqNo: 103,
            name: 'Berar Finance Limited',
            shortName: 'Berar Finance',
            isin: 'INE998Y01017',
            category: 'Financial Services',
            industry: 'Two-Wheeler Loans & Regional NBFC',
            logo: 'assets/images/company-logos/berar-finance-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Berar Finance Limited Unlisted Shares. Official Scrip #103 in the Official Directory with ISIN INE998Y01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE998Y01017', 'Official Scrip: #103', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Berar Finance Limited, operating in the Two-Wheeler Loans & Regional NBFC sector. All trades subject to confirmation.'
        },
        {
            id: 'madhur-iron',
            seqNo: 104,
            name: 'Madhur Iron & Steel India Limited',
            shortName: 'Madhur Iron & Steel',
            isin: 'INE0TO301014',
            category: 'Manufacturing',
            industry: 'Structural Steel Manufacturing & Trading',
            logo: 'assets/images/company-logos/madhur-iron-and-steel-india-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Madhur Iron & Steel India Limited Unlisted Shares. Official Scrip #104 in the Official Directory with ISIN INE0TO301014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TO301014', 'Official Scrip: #104', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Madhur Iron & Steel India Limited, operating in the Structural Steel Manufacturing & Trading sector. All trades subject to confirmation.'
        },
        {
            id: 'jsr-dynamics',
            seqNo: 111,
            name: 'JSR Dynamics Limited',
            shortName: 'JSR Dynamics',
            isin: 'INE0JFD01014',
            category: 'Manufacturing',
            industry: 'Indigenous Guided Missiles & Defense Systems',
            logo: 'assets/images/company-logos/jsr-dynamics-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for JSR Dynamics Limited Unlisted Shares. Official Scrip #111 in the Official Directory with ISIN INE0JFD01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0JFD01014', 'Official Scrip: #111', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for JSR Dynamics Limited, operating in the Indigenous Guided Missiles & Defense Systems sector. All trades subject to confirmation.'
        },
        {
            id: 'hindon-mercantile',
            seqNo: 112,
            name: 'Hindon Mercantile Limited',
            shortName: 'HML',
            isin: 'INE08GI01012',
            category: 'Financial Services',
            industry: 'Commercial Loans & Structured Credit',
            logo: 'assets/images/company-logos/hindon-mercantile-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Hindon Mercantile Limited Unlisted Shares. Official Scrip #112 in the Official Directory with ISIN INE08GI01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE08GI01012', 'Official Scrip: #112', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Hindon Mercantile Limited, operating in the Commercial Loans & Structured Credit sector. All trades subject to confirmation.'
        },
        {
            id: 'insolare',
            seqNo: 113,
            name: 'InSolare Energy Limited',
            shortName: 'InSolare',
            isin: 'INE0TSJ01021',
            category: 'Energy',
            industry: 'Utility Solar Plants & Renewable EPC',
            logo: 'assets/images/company-logos/insolare-energy-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for InSolare Energy Limited Unlisted Shares. Official Scrip #113 in the Official Directory with ISIN INE0TSJ01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TSJ01021', 'Official Scrip: #113', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for InSolare Energy Limited, operating in the Utility Solar Plants & Renewable EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'garuda-aerospace',
            seqNo: 114,
            name: 'Garuda Aerospace Limited',
            shortName: 'Garuda Aerospace',
            isin: 'INE0REL01021',
            category: 'Technology',
            industry: 'Agricultural Drones & Defense UAVs',
            logo: 'assets/images/company-logos/garuda-aerospace-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Garuda Aerospace Limited Unlisted Shares. Official Scrip #114 in the Official Directory with ISIN INE0REL01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0REL01021', 'Official Scrip: #114', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Garuda Aerospace Limited, operating in the Agricultural Drones & Defense UAVs sector. All trades subject to confirmation.'
        },
        {
            id: 'shaya-polymers',
            seqNo: 118,
            name: 'Shaya Polymers Ltd',
            shortName: 'Shaya Polymers',
            isin: 'INE0QHS01013',
            category: 'Manufacturing',
            industry: 'Polyurethane & Polymer Manufacturing',
            logo: 'assets/images/company-logos/shaya-polymers-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Shaya Polymers Ltd Unlisted Shares. Official Scrip #118 in the Official Directory with ISIN INE0QHS01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0QHS01013', 'Official Scrip: #118', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Shaya Polymers Ltd, operating in the Polyurethane & Polymer Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'orbis-financial',
            seqNo: 119,
            name: 'Orbis Financial Corporation Limited',
            shortName: 'Orbis Financial',
            isin: 'INE155K01013',
            category: 'Financial Services',
            industry: 'Custodial, Clearing & Securities Services',
            logo: 'assets/images/company-logos/orbis-financial.png',
            about: 'Meera Associates is a trusted facilitator for Orbis Financial Corporation Limited Unlisted Shares with ISIN INE155K01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE155K01013', 'SEBI Registered Custodian', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Orbis Financial Corporation Limited, operating in Custodial, Clearing & Securities Services. All trades subject to confirmation.'
        },
        {
            id: 'airlife-gases',
            seqNo: 120,
            name: 'Airlife Gases Private Limited',
            shortName: 'Airlife Gases',
            isin: 'INE1G0001017',
            category: 'Manufacturing',
            industry: 'Industrial & Medical Gases',
            logo: 'assets/images/company-logos/airlife-gases-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Airlife Gases Private Limited Unlisted Shares with ISIN INE1G0001017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1G0001017', 'Industrial & Medical Gases', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Airlife Gases Private Limited, operating in the Industrial & Medical Gases sector. All trades subject to confirmation.'
        },
        {
            id: 'evergreen-recyclekaro',
            seqNo: 123,
            name: 'Evergreen Recyclekaro (India) Limited',
            shortName: 'Recyclekaro',
            isin: 'INE0HAD01019',
            category: 'Energy',
            industry: 'E-Waste & Li-Ion Battery Recycling',
            logo: 'assets/images/company-logos/evergreen-recyclekaro-india-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Evergreen Recyclekaro (India) Limited Unlisted Shares with ISIN INE0HAD01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0HAD01019', 'Battery & E-Waste Recycling', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Evergreen Recyclekaro (India) Limited, operating in E-Waste & Lithium-Ion Battery Recycling. All trades subject to confirmation.'
        },
        {
            id: 'jai-mata-engineering',
            seqNo: 126,
            name: 'Jai Mata Engineering Limited',
            shortName: 'Jai Mata Engineering',
            isin: 'INE0E4L01013',
            category: 'Manufacturing',
            industry: 'Precision Engineering & Industrial Components',
            logo: 'assets/images/company-logos/jai-mata-engineering-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Jai Mata Engineering Limited Unlisted Shares with ISIN INE0E4L01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0E4L01013', 'Industrial Engineering', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Jai Mata Engineering Limited, operating in Precision Engineering & Industrial Components. All trades subject to confirmation.'
        },
        {
            id: 'renfra-energy',
            seqNo: 127,
            name: 'Renfra Energy India Limited',
            shortName: 'Renfra Energy',
            isin: 'INE1LPG01028',
            category: 'Energy',
            industry: 'Renewable Power & Solar Infrastructure',
            logo: 'assets/images/company-logos/renfra-energy-india-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Renfra Energy India Limited Unlisted Shares with ISIN INE1LPG01028. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1LPG01028', 'Renewable Energy', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Renfra Energy India Limited, operating in Renewable Power & Solar Infrastructure. All trades subject to confirmation.'
        },
        {
            id: 'yogiji-digi',
            seqNo: 128,
            name: 'Yogiji Digi Limited',
            shortName: 'Yogiji Digi',
            isin: 'INE0SRQ01020',
            category: 'Technology',
            industry: 'Digital Media, IT & Tech Solutions',
            logo: 'assets/images/company-logos/yogiji-digi-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Yogiji Digi Limited Unlisted Shares with ISIN INE0SRQ01020. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0SRQ01020', 'Digital & IT Solutions', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Yogiji Digi Limited, operating in Digital Media & IT Solutions. All trades subject to confirmation.'
        },
        {
            id: 'core-energy',
            seqNo: 129,
            name: 'Core Energy Systems Limited',
            shortName: 'Core Energy Systems',
            isin: 'INE0H2L01014',
            category: 'Energy',
            industry: 'Nuclear, Defence & Clean Energy Engineering',
            logo: 'assets/images/company-logos/core-energy-systems-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Core Energy Systems Limited Unlisted Shares with ISIN INE0H2L01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0H2L01014', 'Clean & Nuclear Energy', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Core Energy Systems Limited, operating in Nuclear, Defence & Clean Energy Engineering. All trades subject to confirmation.'
        },
        {
            id: 'jainam-broking',
            seqNo: 130,
            name: 'Jainam Broking Limited',
            shortName: 'Jainam Broking',
            isin: 'INE0JY501027',
            category: 'Financial Services',
            industry: 'Stock Broking & Wealth Management',
            logo: 'assets/images/company-logos/jainam-broking-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Jainam Broking Limited Unlisted Shares with ISIN INE0JY501027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0JY501027', 'Broking & Capital Markets', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Jainam Broking Limited, operating in Stock Broking & Wealth Management. All trades subject to confirmation.'
        },
        {
            id: 'cosmic-pv',
            seqNo: 131,
            name: 'Cosmic PV Power Limited',
            shortName: 'Cosmic PV Power',
            isin: 'INE13V701016',
            category: 'Energy',
            industry: 'Solar Photovoltaic Module Manufacturing',
            logo: 'assets/images/company-logos/cosmic-pv-power-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Cosmic PV Power Limited Unlisted Shares with ISIN INE13V701016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE13V701016', 'Solar PV Manufacturing', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Cosmic PV Power Limited, operating in Solar Photovoltaic Module Manufacturing. All trades subject to confirmation.'
        },
        {
            id: 'eiffil-water',
            seqNo: 132,
            name: 'Eiffil Water Infra Ltd',
            shortName: 'Eiffil Water Infra',
            isin: 'INE1GFM01019',
            category: 'Infrastructure',
            industry: 'Water Treatment & Infrastructure Solutions',
            logo: 'assets/images/company-logos/eiffil-water-infra-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Eiffil Water Infra Ltd Unlisted Shares with ISIN INE1GFM01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1GFM01019', 'Water Infrastructure', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Eiffil Water Infra Ltd, operating in Water Treatment & Infrastructure Solutions. All trades subject to confirmation.'
        },
        {
            id: 'proyuga',
            seqNo: 133,
            name: 'Proyuga Advanced Tech Ltd',
            shortName: 'Proyuga Advanced Tech',
            isin: 'INE495Y01014',
            category: 'Technology',
            industry: 'Virtual Reality, Simulation & Deep Tech',
            logo: 'assets/images/company-logos/proyuga-advanced-tech-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Proyuga Advanced Tech Ltd Unlisted Shares with ISIN INE495Y01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE495Y01014', 'Deep Tech & VR', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Proyuga Advanced Tech Ltd, operating in Virtual Reality, Simulation & Deep Tech. All trades subject to confirmation.'
        },
        {
            id: 'soleos',
            seqNo: 134,
            name: 'Soleos Energy Ltd',
            shortName: 'Soleos Energy',
            isin: 'INE0VL901028',
            category: 'Energy',
            industry: 'Solar EPC & Renewable Energy Solutions',
            logo: 'assets/images/company-logos/soleos-energy-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Soleos Energy Ltd Unlisted Shares with ISIN INE0VL901028. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0VL901028', 'Solar EPC & Clean Energy', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Soleos Energy Ltd, operating in Solar EPC & Renewable Energy Solutions. All trades subject to confirmation.'
        },
        {
            id: 'gamma-rotors',
            seqNo: 135,
            name: 'Gamma Rotors Limited',
            shortName: 'Gamma Rotors',
            isin: 'INE1VD201014',
            category: 'Technology',
            industry: 'Defence UAVs & Tactical Drone Systems',
            logo: 'assets/images/company-logos/gamma-rotors-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Gamma Rotors Limited Unlisted Shares with ISIN INE1VD201014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1VD201014', 'Defence Drones & UAVs', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Gamma Rotors Limited, operating in Defence UAVs & Tactical Drone Systems. All trades subject to confirmation.'
        },
        {
            id: 'esl-steel',
            seqNo: 141,
            name: 'ESL Steel Limited',
            shortName: 'ESL Steel',
            isin: 'INE481K01021',
            category: 'Manufacturing',
            industry: 'Integrated Steel & Ductile Iron Pipes',
            logo: 'assets/images/company-logos/esl-steel-limited.png',
            about: 'Meera Associates is a trusted facilitator for ESL Steel Limited Unlisted Shares with ISIN INE481K01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE481K01021', 'Vedanta Group Subsidiary', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for ESL Steel Limited, operating in Integrated Steel & Ductile Iron Pipes. All trades subject to confirmation.'
        },
        {
            id: 'hindustan-engineering',
            seqNo: 142,
            name: 'Hindustan Engineering and Industries Ltd',
            shortName: 'Hindustan Engineering',
            isin: 'INE665C01026',
            category: 'Manufacturing',
            industry: 'Railway Rolling Stock, Foundries & Chemicals',
            logo: 'assets/images/company-logos/hindustan-engineering-and-industries-ltd.png',
            about: 'Meera Associates is a trusted facilitator for Hindustan Engineering and Industries Ltd Unlisted Shares with ISIN INE665C01026. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE665C01026', 'Railway & Heavy Engineering', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Hindustan Engineering and Industries Ltd, operating in Railway Wagons, Foundries & Chemicals. All trades subject to confirmation.'
        },
        {
            id: 'bharat-nidhi',
            seqNo: 143,
            name: 'Bharat Nidhi Limited',
            shortName: 'Bharat Nidhi',
            isin: 'INE286F01016',
            category: 'Financial Services',
            industry: 'Investment & Holding Company (BCCL Stake)',
            logo: 'assets/images/company-logos/bharat-nidhi-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Bharat Nidhi Limited Unlisted Shares with ISIN INE286F01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE286F01016', 'BCCL Holding Company', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Bharat Nidhi Limited, operating as an Investment & Holding Company. All trades subject to confirmation.'
        },
        {
            id: 'yotta-data-services',
            seqNo: 144,
            name: 'Yotta Data Services Private Limited',
            shortName: 'Yotta Data Services',
            isin: 'INE1ZSB01015',
            category: 'Technology',
            industry: 'Hyperscale Data Centers, Cloud & AI Infrastructure',
            logo: 'assets/images/company-logos/yotta-data-services-ltd.svg',
            about: 'Meera Associates is a trusted facilitator for Yotta Data Services Private Limited Unlisted Shares with ISIN INE1ZSB01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1ZSB01015', 'Hiranandani Group', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Yotta Data Services Private Limited, operating in Hyperscale Data Centers, Cloud & AI Infrastructure. All trades subject to confirmation.'
        },
        {
            id: 'krasny-defence',
            seqNo: 145,
            name: 'Krasny Defence Technologies Limited',
            shortName: 'Krasny Defence',
            isin: 'INE0J8D01024',
            category: 'Manufacturing',
            industry: 'Defence Equipment Lifecycle & Naval Systems',
            logo: 'assets/images/company-logos/krasny-defence-technologies-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Krasny Defence Technologies Limited Unlisted Shares with ISIN INE0J8D01024. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0J8D01024', 'Defence & Naval Systems', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Krasny Defence Technologies Limited, operating in Defence Equipment Lifecycle & Naval Systems. All trades subject to confirmation.'
        },
        {
            id: 'bharat-hotels',
            seqNo: 146,
            name: 'Bharat Hotels Limited (The LaLiT)',
            shortName: 'Bharat Hotels',
            isin: 'INE466A01015',
            category: 'Consumer',
            industry: 'Luxury Hospitality, Hotels & Resorts',
            logo: 'assets/images/company-logos/bharat-hotels-limited.png',
            about: 'Meera Associates is a trusted facilitator for Bharat Hotels Limited (The LaLiT) Unlisted Shares with ISIN INE466A01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE466A01015', 'The LaLiT Hospitality Group', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Bharat Hotels Limited (The LaLiT), operating in Luxury Hospitality, Hotels & Resorts. All trades subject to confirmation.'
        },
        {
            id: 'veremax-technologies',
            seqNo: 147,
            name: 'Veremax Technologie Services Limited',
            shortName: 'Veremax Technologies',
            isin: 'INE1K1L01010',
            category: 'Technology',
            industry: 'Telecom Infrastructure, EPC & O&M Services',
            logo: 'assets/images/company-logos/veremax-technologies.png',
            about: 'Meera Associates is a trusted facilitator for Veremax Technologie Services Limited Unlisted Shares with ISIN INE1K1L01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1K1L01010', '5G, Fiber & EV Infra EPC', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Veremax Technologie Services Limited, operating in Telecom Infrastructure, EPC & O&M Services. All trades subject to confirmation.'
        },
        {
            id: 'instaworld-foods',
            seqNo: 148,
            name: 'Instaworld Foods Limited',
            shortName: 'Instaworld Foods',
            isin: 'INE0XMR01011',
            category: 'Consumer',
            industry: 'FMCG & Packaged Food Products',
            logo: 'assets/images/company-logos/instaworld-foods-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Instaworld Foods Limited Unlisted Shares with ISIN INE0XMR01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0XMR01011', 'FMCG & Food Products', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Instaworld Foods Limited, operating in FMCG & Packaged Food Products. All trades subject to confirmation.'
        },
        {
            id: 'vivriti-next',
            seqNo: 149,
            name: 'Vivriti Next Limited',
            shortName: 'Vivriti Next',
            isin: 'IN90OUB01015',
            category: 'Financial Services',
            industry: 'Institutional Debt & FinTech Platform',
            logo: 'assets/images/company-logos/vivriti-next-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Vivriti Next Limited Unlisted Shares with ISIN IN90OUB01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: IN90OUB01015', 'FinTech & Debt Platform', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Vivriti Next Limited, operating in Institutional Debt & FinTech Platform. All trades subject to confirmation.'
        },
        {
            id: 'sundrops-energia',
            seqNo: 150,
            name: 'Sun Drops Energia Limited',
            shortName: 'Sun Drops Energia',
            isin: 'INE0H1U01025',
            category: 'Energy',
            industry: 'Solar & Renewable Power Generation',
            logo: 'assets/images/company-logos/sun-drops-energia-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Sun Drops Energia Limited Unlisted Shares with ISIN INE0H1U01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0H1U01025', 'KP Group Renewable Arm', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Sun Drops Energia Limited, operating in Solar & Renewable Power Generation. All trades subject to confirmation.'
        },
        {
            id: 'maverick-simulation',
            seqNo: 151,
            name: 'Maverick Simulation Solutions Limited',
            shortName: 'Maverick Simulation',
            isin: 'INE1BEQ01014',
            category: 'Technology',
            industry: 'Defence & Aviation Simulation Systems',
            logo: 'assets/images/company-logos/maverick-simulation-solutions-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Maverick Simulation Solutions Limited Unlisted Shares with ISIN INE1BEQ01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1BEQ01014', 'Defence Simulation', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Maverick Simulation Solutions Limited, operating in Defence & Aviation Simulation Systems. All trades subject to confirmation.'
        },
        {
            id: 'kusum-industrial-gases',
            seqNo: 152,
            name: 'Kusum Industrial Gases Limited',
            shortName: 'Kusum Industrial Gases',
            isin: 'INE493C01015',
            category: 'Manufacturing',
            industry: 'Industrial & Specialty Gases',
            logo: 'assets/images/company-logos/kusum-industrial-gases-ltd.jpg',
            about: 'Meera Associates is a trusted facilitator for Kusum Industrial Gases Limited Unlisted Shares with ISIN INE493C01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE493C01015', 'Industrial Gases', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Kusum Industrial Gases Limited, operating in Industrial & Specialty Gases. All trades subject to confirmation.'
        },
        {
            id: 'paymate-india',
            seqNo: 153,
            name: 'PayMate India Limited',
            shortName: 'PayMate India',
            isin: 'INE08J501021',
            category: 'Financial Services',
            industry: 'B2B Digital Payments & FinTech',
            logo: 'assets/images/company-logos/paymate-india-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for PayMate India Limited Unlisted Shares with ISIN INE08J501021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE08J501021', 'B2B FinTech Payments', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for PayMate India Limited, operating in B2B Digital Payments & FinTech. All trades subject to confirmation.'
        },
        {
            id: 'ticker',
            seqNo: 154,
            name: 'Ticker Limited',
            shortName: 'Ticker',
            isin: 'INE0JS401010',
            category: 'Technology',
            industry: 'Financial Market Data & Analytics',
            logo: 'assets/images/company-logos/ticker-limited.jpg',
            about: 'Meera Associates is a trusted facilitator for Ticker Limited Unlisted Shares with ISIN INE0JS401010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0JS401010', 'Market Data & Analytics', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Ticker Limited, operating in Financial Market Data & Analytics. All trades subject to confirmation.'
        }
        ];

    // Extended Unlisted Scrips Table Directory (deduplicated; excluded from blocks below)
    const rawTableScripsData = [
        { isin: 'INE130H01012', name: 'AB CORP LIMITED' },
        { isin: 'INE578E01019', name: 'APL METALS LIMITED' },
        { isin: 'INE907C01022', name: 'AUCKLAND INTERNATIONAL LTD' },
        { isin: 'INE944K01010', name: 'A V THOMAS AND COMPANY LTD' },
        { isin: 'INE229F01024', name: "BAGGRY'S INDIA LTD" },
        { isin: 'INE053B01019', name: 'BOSCH CHACHIES SYSTEMS INDIA LTD.' },
        { isin: 'INE227E01013', name: 'CAMAC COMMERCIAL COMPANY LIMITED' },
        { isin: 'INE229E01019', name: 'COSTAL ROADWAYS LTD' },
        { isin: 'INE200F01017', name: 'DALMIA REFRACTORIES LIMITED' },
        { isin: 'INE00H901015', name: 'DEYS MEDICAL STORES (MFG) LTD' },
        { isin: 'INE927X01018', name: 'ELCID INVESTMENTS LIMITED' },
        { isin: 'INE267F01024', name: 'ENGLISH INDIAN CLAYS LIMITED' },
        { isin: 'INE684E01015', name: 'EASTERN INVESTMENTS LIMITED' },
        { isin: 'INE527A01014', name: 'GKN DRIVELINE (INDIA) LIMITED' },
        { isin: 'INE678L01012', name: 'INDIAN COMMODITY EXCHANGE LTD.' },
        { isin: 'INE361G01015', name: 'J. K. INVESTO TRADE (INDIA) LIMITED' },
        { isin: 'INE087D01013', name: 'MAHARAJA SHREE UMAID MILLS LIMITED' },
        { isin: 'INE0QWL01025', name: 'AITMC VENTURES LTD' },
        { isin: 'INE111G01014', name: 'JARDINE HENDERSON LIMITED' },
        { isin: 'INE353T01015', name: 'JOHN OAKEY & MOHAN LTD.' },
        { isin: 'INE0V2L01016', name: 'QUALITY ENVIRO ENGINEERS LIMITED' },
        { isin: 'INE0NLL01017', name: 'GYNOFEM HEALTHCARE AND PHARMACEUTICALS LIMITED' },
        { isin: 'INE0RYY01014', name: 'APOLLO FASHION INTERNATIONAL LIMITED' },
        { isin: 'INE075T01014', name: 'FLIPKART INDIA PRIVATE LIMITED' },
        { isin: 'INE0MDG01016', name: 'BLSX LIMITED' },
        { isin: 'INE404T01016', name: 'CREMICA FOOD INDUSTRIES LIMITED' },
        { isin: 'INE06DH01023', name: 'OFB TECH LIMITED' },
        { isin: 'INE0SE901014', name: 'INFOBAY AI LIMITED' },
        { isin: 'INE0ZD001015', name: 'MACHINT SOLUTIONS LTD' },
        { isin: 'INE0K3N01021', name: 'ECOSURE PULPMOLDING TECH LTD' },
        { isin: 'INE0L7001038', name: 'ABSOLUTE PROJECTS INDIA LTD' },
        { isin: 'INE254X01017', name: 'EAST INDIA PHARMACEUTICAL WORKS LTD' },
        { isin: 'INE0PC101016', name: 'IMPERATIVE BUSINESS VENTURES LTD' },
        { isin: 'INE0U3P01016', name: 'BOOTES IMPEX TECH LTD' },
        { isin: 'INE03NO01017', name: 'MAYASHEEL RETAIL INDIA LIMITED' },
        { isin: 'INE215A01016', name: 'MERIND LIMITED' },
        { isin: 'INE677G01014', name: 'NIDEC INDIA PRECISION TOOLS LTD..' },
        { isin: 'INE361N01011', name: 'PARRY AGRO' },
        { isin: 'INE057F01011', name: 'PNB FINANCE & INDUSTRIES LIMITED' },
        { isin: 'INE101F01017', name: 'PREMIER CRYOGENICS LTD' },
        { isin: 'INE308U01017', name: 'INKEL LIMITED' },
        { isin: 'INE01LF01013', name: 'ROOTS MULTICLEAN LIMITED' },
        { isin: 'INE826F01019', name: 'RYDAK SYNDICATE LIMITED' },
        { isin: 'INE038G01019', name: 'SAB MILLER INDIA LIMITED' },
        { isin: 'INE467K01012', name: 'SEA LORD CONTAINERS LIMITED' },
        { isin: 'INE569E01018', name: 'SICOM LIMITED' },
        { isin: 'INE528I01015', name: 'SPRAY ENGINEERING DEVICES LIMITED' },
        { isin: 'INE786V01012', name: 'S.M.I.L.E. MICROFINANCE LIMITED' },
        { isin: 'INE420F01011', name: 'T.STANES AND COMPANY LIMITED' },
        { isin: 'INE162M01015', name: 'CREDO ADVANCED CHEMICALS LTD' },
        { isin: 'INE0T0H01020', name: 'DELTA GALAXY ENGINEERING-SER-LTD' },
        { isin: 'INE00FO01027', name: 'VANAZ ENGINEERS LTD' },
        { isin: 'INE0U5I01016', name: 'SOLAR91 CLEANTECH LIMITED' },
        { isin: 'INE0G1R01014', name: 'SHRENI SHARES LIMITED' },
        { isin: 'INE142401012', name: 'HIMALAYAN HELI SERVICES LIMITED' },
        { isin: 'INE404C01012', name: 'AMOL MINECHEM LIMITED' },
        { isin: 'INE0T9101011', name: 'ADIANCE TECHNOLOGIES LTD' },
        { isin: 'INE0VWW01014', name: 'INVADE AGRO LIMITED' },
        { isin: 'INE2OKH01011', name: 'INVADE MILLS LIMITED' },
        { isin: 'INE0EEI01017', name: 'Pharmed Limited' },
        { isin: 'INE838A01015', name: 'Apollo Green Energy Ltd' },
        { isin: 'INE178Z01013', name: 'Goa Shipyard Ltd' },
        { isin: 'INE0Q0K01019', name: 'Rapido' },
        { isin: 'INE1CNX01019', name: 'Shakti Infra Pvt. Ltd' },
        { isin: 'INE884Q01015', name: 'Midland Microfinance Ltd' },
        { isin: 'INE03IE01018', name: 'Milton Cycle Industries Limited' },
        { isin: 'INE155D01018', name: 'Schneider Electric President Systems Limited' },
        { isin: 'INE02YY01015', name: 'Elofic Industries Ltd' },
        { isin: 'INE431D01013', name: 'Hella India Lighting Limited' },
        { isin: 'INE743B01015', name: 'India Carbon Limited' },
        { isin: 'INE01CY01013', name: 'ICL Fincorp Limited' },
        { isin: 'INE0UJK01018', name: 'RRP Electronics Limited' },
        { isin: 'INE031H01012', name: 'SAN Engineering & Locomotive Co. Limited' },
        { isin: 'INE328E01027', name: 'Ramaraju Surgical Cotton Mills Limited' },
        { isin: 'INE365Z01016', name: 'Sri Vishnu Shankar Mill Limited' },
        { isin: 'INE651L01019', name: 'MIL Industries Limited' },
        { isin: 'INE923S01017', name: 'Hicks Thermometers (India) Ltd' },
        { isin: 'INE052F01012', name: 'C&S Electric Limited' },
        { isin: 'INE041101010', name: 'Empire Spices & Foods Limited' },
        { isin: 'INE705H01011', name: 'Mohindra Fasteners Limited' },
        { isin: 'INE01US01017', name: 'Digvijay Finlease Ltd' },
        { isin: 'INE0PO201010', name: 'Matrix Gas & Renewables Ltd' },
        { isin: 'INE058T01010', name: 'BigBasket Enterprises Ltd' },
        { isin: 'INE435H01023', name: 'Alternicq Ltd' },
        { isin: 'INE093H01012', name: 'Ring Plus Aqua Limited' },
        { isin: 'INE257H01021', name: 'BVG India Limited' },
        { isin: 'INE848Y01014', name: 'Honeywell Electrical Devices & Systems India Ltd' },
        { isin: 'INE467C01027', name: 'Jupiter International Limited' },
        { isin: 'INE701C01011', name: 'Axles India Limited' },
        { isin: 'INE06DT01010', name: 'NCL Holdings (A&S) Limited' },
        { isin: 'INE028W01017', name: 'RKB Global Limited' },
        { isin: 'INE894K01025', name: 'Prabhudas Lilladher Advisory Services Ltd (PL Capital)' },
        { isin: 'INE1G8T01014', name: 'Inox Neo Energies Limited' },
        { isin: 'INE19IG01027', name: 'Goldi Solar Limited' },
        { isin: 'INE124N01039', name: 'SK Finance Limited' },
        { isin: 'INE321A01020', name: 'Inox Air Products Limited' },
        { isin: 'INE0HGT01012', name: 'S3V Vascular Technologies Limited' },
        { isin: 'INE0BC201010', name: 'Mtandt Rentals Ltd' },
        { isin: 'INE124D01014', name: 'IndusInd General Insurance Company Ltd' },
        { isin: 'INE510I01013', name: 'The Calcutta Stock Exchange Limited' },
        { isin: 'INE06NN01012', name: 'Down Town Hospital Limited' },
        { isin: 'INE946D01010', name: 'The Hindustan Times Limited' },
        { isin: 'INE1NDM01010', name: 'HVR Solar Limited' },
        { isin: 'INE146O01014', name: 'Hinduja Leyland Finance Limited' },
        { isin: 'INE0UGF01014', name: 'Claps Oiltech Limited' },
        { isin: 'INE372G01038', name: 'CTR Manufacturing Industries Limited' },
        { isin: 'INE0NQH01022', name: 'E Trav Tech Limited' },
        { isin: 'INE11LE01015', name: 'GalaxEye Space Solutions Limited' }
        ];

    // Deduplicate table scrips by ISIN and exclude any matching company from the blocks grid
    const tableIsinSet = new Set();
    const tableScripsData = [];
    rawTableScripsData.forEach(item => {
        const normIsin = (item.isin || '').trim().toUpperCase();
        if (normIsin && !tableIsinSet.has(normIsin)) {
            tableIsinSet.add(normIsin);
            tableScripsData.push({ isin: normIsin, name: item.name.trim() });
        }
    });

    const blockCompaniesData = companiesData.filter(comp => {
        const normIsin = (comp.isin || '').trim().toUpperCase();
        return !tableIsinSet.has(normIsin);
    });
    // DOM Elements
    const gridContainer = document.getElementById('company-grid');
    const tableWrap = document.getElementById('unlisted-scrips-table-wrap');
    const tableSearchInput = document.getElementById('table-search-input');
    const tableCounterDisplay = document.getElementById('table-counter');
    const tableNoResultsMsg = document.getElementById('table-no-results-msg');
    const searchInput = document.getElementById('company-search-input');
    const filterButtons = document.querySelectorAll('.filter-pill');
    const sortSelect = document.getElementById('company-sort-select');
    const counterDisplay = document.getElementById('company-counter');
    const noResultsMsg = document.getElementById('no-results-msg');

    // Modals
    const detailModal = document.getElementById('company-detail-modal');
    const detailModalClose = document.getElementById('detail-modal-close');
    const enquiryModal = document.getElementById('unlisted-enquiry-modal');
    const enquiryModalClose = document.getElementById('enquiry-modal-close');
    const enquiryForm = document.getElementById('unlisted-enquiry-form');
    const enquiryCompanyInput = document.getElementById('enquiry-company-name');
    const enquirySuccessMsg = document.getElementById('enquiry-success-message');
    const heroEnquireBtn = document.getElementById('hero-enquire-btn');
    const bannerEnquireBtn = document.getElementById('banner-enquire-btn');

    // State Variables
    let currentCategory = 'all';
    let currentSearchQuery = '';
    let currentSortOrder = 'default'; // Preserves exact official Price List sequence (#1 to #99)
    let tableSearchQuery = '';

    // Render Function
    function renderCompanies() {
        if (!gridContainer) return;

        // 1. Filter by Category (excluding scrips already displayed in the table below)
        let filtered = blockCompaniesData.filter(comp => {
            if (currentCategory === 'all') return true;
            return comp.category.toLowerCase() === currentCategory.toLowerCase();
        });

        // 2. Filter by Search Query
        if (currentSearchQuery.trim()) {
            const query = currentSearchQuery.toLowerCase().trim();
            filtered = filtered.filter(comp => {
                return comp.name.toLowerCase().includes(query) ||
                       comp.shortName.toLowerCase().includes(query) ||
                       comp.isin.toLowerCase().includes(query) ||
                       comp.industry.toLowerCase().includes(query) ||
                       comp.category.toLowerCase().includes(query) ||
                       String(comp.seqNo).includes(query);
            });
        }

        // 3. Sort
        filtered.sort((a, b) => {
            if (currentSortOrder === 'default') {
                return a.seqNo - b.seqNo; // Exact 1 to 99 sequence from Official Directory
            } else if (currentSortOrder === 'az') {
                return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
            } else if (currentSortOrder === 'za') {
                return b.name.toLowerCase().localeCompare(a.name.toLowerCase());
            }
            return a.seqNo - b.seqNo;
        });

        // Update Counter
        if (counterDisplay) {
            counterDisplay.textContent = `Showing ${filtered.length} of ${blockCompaniesData.length} Companies`;
        }

        // Empty State
        if (filtered.length === 0) {
            gridContainer.innerHTML = '';
            if (noResultsMsg) noResultsMsg.style.display = 'block';
            return;
        } else {
            if (noResultsMsg) noResultsMsg.style.display = 'none';
        }

    function getSeoCompanyUrl(name) {
        const s = String(name || '').toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        const slug = s.endsWith('unlisted-shares') ? s : (s + '-unlisted-shares');
        return 'unlisted-shares/' + slug + '.html';
    }
        // Render Cards
        gridContainer.innerHTML = filtered.map(comp => {
            const seoUrl = getSeoCompanyUrl(comp.name);
            const profileUrl = seoUrl || companyScriptPages[comp.id] || isinToScriptPage[(comp.isin || '').trim().toUpperCase()] || '';
            const titleHtml = profileUrl ? `<a href="${profileUrl}" style="color: inherit; text-decoration: none;">${comp.name}</a>` : comp.name;
            return `
            <div class="company-card" data-id="${comp.id}">
                <div class="card-logo-container">
                    ${window.CompanyLogo ? window.CompanyLogo.renderHtml({ isin: comp.isin, id: comp.id, name: comp.name, variant: 'card', alt: comp.name + ' Official Logo' }) : `<img src="${comp.logo}" alt="${comp.name} Official Logo" class="company-logo-img company-logo-img--card" loading="lazy" decoding="async">`}
                </div>
                <div class="card-body">
                    <h3 class="company-card-name" title="${comp.name}">${titleHtml}</h3>
                    <div class="card-meta-row">
                        <span class="card-isin-pill" title="ISIN Code"><span class="meta-label">ISIN:</span> ${comp.isin}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <a href="${seoUrl}" class="btn-card-details" style="display: inline-flex; align-items: center; justify-content: center; text-decoration: none;" data-id="${comp.id}">VIEW DETAILS</a>
                </div>
            </div>
        `;
        }).join('');

        // Attach listeners
        attachCardListeners();
    }

    // Dedicated Script Profile Pages Mapping
    const companyScriptPages = {
        'greenzo': 'unlisted-shares/greenzoenergy/greenzoenergy.html',
        'incred-capital': 'unlisted-shares/incredcapital/incredcapital.html',
        'sterlite-electric': 'unlisted-shares/sterlitepower/sterlitepower.html',
        'pxil': 'unlisted-shares/pxil/pxil.html',
        'ncdex': 'unlisted-shares/ncdex/ncdex.html',
        'pharmed': 'unlisted-shares/pharmed/pharmed.html',
        'goa-shipyard': 'unlisted-shares/goashipyard/goashipyard.html',
        'rite-water': 'unlisted-shares/ritewater/ritewater.html',
        'anugraha': 'unlisted-shares/anugrahavalve/anugrahavalve.html',
        'gfcl-ev': 'unlisted-shares/gfclev/gfclev.html',
        'gfclev': 'unlisted-shares/gfclev/gfclev.html',
        'gfcl': 'unlisted-shares/gfclev/gfclev.html',
        'soleos': 'unlisted-shares/soleos/soleos.html',
        'soleos-energy': 'unlisted-shares/soleos/soleos.html',
        'proyuga': 'unlisted-shares/proyuga/proyuga.html',
        'proyug': 'unlisted-shares/proyuga/proyuga.html',
        'proyuga-advanced-tech': 'unlisted-shares/proyuga/proyuga.html',
        'eiffil-water': 'unlisted-shares/eiffilwater/eiffilwater.html',
        'eiffilwater': 'unlisted-shares/eiffilwater/eiffilwater.html',
        'insolare': 'unlisted-shares/insolare/insolare.html',
        'garuda-aerospace': 'unlisted-shares/garudaaerospace/garudaaerospace.html',
        'garuda': 'unlisted-shares/garudaaerospace/garudaaerospace.html',
        'hindon-mercantile': 'unlisted-shares/hindonmercantile/hindonmercantile.html',
        'hindon': 'unlisted-shares/hindonmercantile/hindonmercantile.html',
        'vivriti-next': 'unlisted-shares/vivritinext/vivritinext.html',
        'vivriti': 'unlisted-shares/vivritinext/vivritinext.html',
        'maverick': 'unlisted-shares/mavericksimulation/mavericksimulation.html',
        'maverick-simulation': 'unlisted-shares/mavericksimulation/mavericksimulation.html',
        'recyclekaro': 'unlisted-shares/recyclekaro/recyclekaro.html',
        'evergreen-recyclekaro': 'unlisted-shares/recyclekaro/recyclekaro.html',
        'cosmic-pv': 'unlisted-shares/cosmicpv/cosmicpv.html',
        'cosmicpv': 'unlisted-shares/cosmicpv/cosmicpv.html',
        'sundrops': 'unlisted-shares/sundropsenergia/sundropsenergia.html',
        'sundrops-energia': 'unlisted-shares/sundropsenergia/sundropsenergia.html',
        'ofbusiness': 'unlisted-shares/ofbusiness/ofbusiness.html',
        'ofb': 'unlisted-shares/ofbusiness/ofbusiness.html',
        'ofb-tech': 'unlisted-shares/ofbusiness/ofbusiness.html',
        'infobay': 'unlisted-shares/infobayai/infobayai.html',
        'infobay-ai': 'unlisted-shares/infobayai/infobayai.html',
        'sk-finance': 'unlisted-shares/skfinance/skfinance.html',
        'skfinance': 'unlisted-shares/skfinance/skfinance.html',
        'jsr-dynamics': 'unlisted-shares/jsrdynamics/jsrdynamics.html',
        'jsrdynamics': 'unlisted-shares/jsrdynamics/jsrdynamics.html',
        'inox-air-products': 'unlisted-shares/inoxairproducts/inoxairproducts.html',
        'inoxairproducts': 'unlisted-shares/inoxairproducts/inoxairproducts.html',
        'goldi-solar': 'unlisted-shares/goldisolar/goldisolar.html',
        'goldisolar': 'unlisted-shares/goldisolar/goldisolar.html',
        'rkb-global': 'unlisted-shares/rkbglobal/rkbglobal.html',
        'rkbglobal': 'unlisted-shares/rkbglobal/rkbglobal.html',
        'prabhudas-lilladher': 'unlisted-shares/plindia/plindia.html',
        'pl-capital': 'unlisted-shares/plindia/plindia.html',
        'plindia': 'unlisted-shares/plindia/plindia.html',
        'inox-neo': 'unlisted-shares/inoxneo/inoxneo.html',
        'inox-leasing': 'unlisted-shares/inoxleasing/inoxleasing.html',
        'inox-leasing-finance': 'unlisted-shares/inoxleasing/inoxleasing.html',
        'inoxleasing': 'unlisted-shares/inoxleasing/inoxleasing.html',
        'ilfl': 'unlisted-shares/inoxleasing/inoxleasing.html',
        'inox-neo-energies': 'unlisted-shares/inoxneo/inoxneo.html',
        'inoxneo': 'unlisted-shares/inoxneo/inoxneo.html',
        'hpx': 'unlisted-shares/hpx/hpx.html',
        'care-health': 'unlisted-shares/carehealth/carehealth.html',
        'carehealth': 'unlisted-shares/carehealth/carehealth.html',
        'msei': 'unlisted-shares/msei/msei.html',
        'mse': 'unlisted-shares/msei/msei.html',
        'indofil': 'unlisted-shares/indofil/indofil.html',
        'sterlite-grid-5': 'unlisted-shares/sterlitegrid5/sterlitegrid5.html',
        'sterlitegrid5': 'unlisted-shares/sterlitegrid5/sterlitegrid5.html',
        'nerl': 'unlisted-shares/nerl/nerl.html',
        'national-e-repository': 'unlisted-shares/nerl/nerl.html',
        'nayara-energy': 'unlisted-shares/nayaraenergy/nayaraenergy.html',
        'nayara': 'unlisted-shares/nayaraenergy/nayaraenergy.html',
        'nayaraenergy': 'unlisted-shares/nayaraenergy/nayaraenergy.html',
        'hdfc-securities': 'unlisted-shares/hdfcsecurities/hdfcsecurities.html',
        'hdfcsecurities': 'unlisted-shares/hdfcsecurities/hdfcsecurities.html',
        'hdfcsec': 'unlisted-shares/hdfcsecurities/hdfcsecurities.html',
        'motilal-oswal-hf': 'unlisted-shares/motilaloswalhf/motilaloswalhf.html',
        'motilal-oswal-home-finance': 'unlisted-shares/motilaloswalhf/motilaloswalhf.html',
        'motilaloswalhf': 'unlisted-shares/motilaloswalhf/motilaloswalhf.html',
        'mohf': 'unlisted-shares/motilaloswalhf/motilaloswalhf.html',
        'ppfas': 'unlisted-shares/ppfas/ppfas.html',
        'parag-parikh': 'unlisted-shares/ppfas/ppfas.html',
        'frick-india': 'unlisted-shares/frickindia/frickindia.html',
        'frick': 'unlisted-shares/frickindia/frickindia.html',
        'frickindia': 'unlisted-shares/frickindia/frickindia.html',
        'sunday-proptech': 'unlisted-shares/sundayproptech/sundayproptech.html',
        'sunday': 'unlisted-shares/sundayproptech/sundayproptech.html',
        'sundayproptech': 'unlisted-shares/sundayproptech/sundayproptech.html',
        'carrier-aircon': 'unlisted-shares/carrier/carrier.html',
        'carrier': 'unlisted-shares/carrier/carrier.html',
        'carrier-airconditioning': 'unlisted-shares/carrier/carrier.html',
        'cial': 'unlisted-shares/cial/cial.html',
        'cochin': 'unlisted-shares/cial/cial.html',
        'cochin-airport': 'unlisted-shares/cial/cial.html',
        'orbis': 'unlisted-shares/orbisfinancial/orbisfinancial.html',
        'orbis-financial': 'unlisted-shares/orbisfinancial/orbisfinancial.html',
        'orbisfinancial': 'unlisted-shares/orbisfinancial/orbisfinancial.html',
        'hero-fincorp': 'unlisted-shares/herofincorp/herofincorp.html',
        'herofincorp': 'unlisted-shares/herofincorp/herofincorp.html',
        'hero-fin-corp': 'unlisted-shares/herofincorp/herofincorp.html',
        'csk': 'unlisted-shares/csk/csk.html',
        'chennai-super-kings': 'unlisted-shares/csk/csk.html',
        'goodluck-defence': 'unlisted-shares/goodluckdefence/goodluckdefence.html',
        'goodluck': 'unlisted-shares/goodluckdefence/goodluckdefence.html',
        'goodluckdefence': 'unlisted-shares/goodluckdefence/goodluckdefence.html',
        'kineco': 'unlisted-shares/kineco/kineco.html',
        'kineco-limited': 'unlisted-shares/kineco/kineco.html',
        'kinecolimited': 'unlisted-shares/kineco/kineco.html',
        'zepto': 'unlisted-shares/zepto/zepto.html',
        'zepto-limited': 'unlisted-shares/zepto/zepto.html',
        'ask-investment': 'unlisted-shares/askinvestment/askinvestment.html',
        'askinvestment': 'unlisted-shares/askinvestment/askinvestment.html',
        'ask-investment-managers': 'unlisted-shares/askinvestment/askinvestment.html',
        'polymatech': 'unlisted-shares/polymatech/polymatech.html',
        'polymatech-electronics': 'unlisted-shares/polymatech/polymatech.html',
        'polymatech-electricals': 'unlisted-shares/polymatech/polymatech.html',
        'trl-krosaki': 'unlisted-shares/trlkrosaki/trlkrosaki.html',
        'trlkrosaki': 'unlisted-shares/trlkrosaki/trlkrosaki.html',
        'trl-krosaki-refractories': 'unlisted-shares/trlkrosaki/trlkrosaki.html',
        'mohan-meakin': 'unlisted-shares/mohanmeakin/mohanmeakin.html',
        'mohanmeakin': 'unlisted-shares/mohanmeakin/mohanmeakin.html',
        'jai-mata': 'unlisted-shares/jaimata/jaimata.html',
        'jaimata': 'unlisted-shares/jaimata/jaimata.html',
        'jmel': 'unlisted-shares/jaimata/jaimata.html',
        'jai-mata-engineering': 'unlisted-shares/jaimata/jaimata.html',
        'igx': 'unlisted-shares/igx/igx.html',
        'indian-gas-exchange': 'unlisted-shares/igx/igx.html',
        'rrp-s4e': 'unlisted-shares/rrps4e/rrps4e.html',
        'rrps4e': 'unlisted-shares/rrps4e/rrps4e.html',
        'rrp-s4e-innovation': 'unlisted-shares/rrps4e/rrps4e.html',
        'apollo-green': 'unlisted-shares/apollogreen/apollogreen.html',
        'apollogreen': 'unlisted-shares/apollogreen/apollogreen.html',
        'apollo-green-energy': 'unlisted-shares/apollogreen/apollogreen.html',
        'hella-infra': 'unlisted-shares/hellainfra/hellainfra.html',
        'hellainfra': 'unlisted-shares/hellainfra/hellainfra.html',
        'infra-market': 'unlisted-shares/hellainfra/hellainfra.html',
        'hella-infra-market': 'unlisted-shares/hellainfra/hellainfra.html',
        'rapido': 'unlisted-shares/rapido/rapido.html',
        'roppen-transportation': 'unlisted-shares/rapido/rapido.html',
        'taparia-tools': 'unlisted-shares/tapariatools/tapariatools.html',
        'tapariatools': 'unlisted-shares/tapariatools/tapariatools.html',
        'taparia': 'unlisted-shares/tapariatools/tapariatools.html',
        'pharmeasy': 'unlisted-shares/apiholdings/apiholdings.html',
        'api-holdings': 'unlisted-shares/apiholdings/apiholdings.html',
        'apiholdings': 'unlisted-shares/apiholdings/apiholdings.html',
        'shaya-polymers': 'unlisted-shares/shayapolymers/shayapolymers.html',
        'shayapolymers': 'unlisted-shares/shayapolymers/shayapolymers.html',
        'shaya': 'unlisted-shares/shayapolymers/shayapolymers.html',
        'shakti-infra': 'unlisted-shares/shaktiinfra/shaktiinfra.html',
        'shaktiinfra': 'unlisted-shares/shaktiinfra/shaktiinfra.html',
        'ncl-buildtek': 'unlisted-shares/nclbuildtek/nclbuildtek.html',
        'nclbuildtek': 'unlisted-shares/nclbuildtek/nclbuildtek.html',
        'bira91': 'unlisted-shares/bira91/bira91.html',
        'merino': 'unlisted-shares/merino/merino.html',
        'mkcl': 'unlisted-shares/mkcl/mkcl.html',
        'capgemini': 'unlisted-shares/capgemini/capgemini.html',
        'midland-micro': 'unlisted-shares/midlandmicro/midlandmicro.html',
        'midlandmicro': 'unlisted-shares/midlandmicro/midlandmicro.html',
        'utkarsh-core': 'unlisted-shares/utkarshcore/utkarshcore.html',
        'utkarshcore': 'unlisted-shares/utkarshcore/utkarshcore.html',
        'indian-potash': 'unlisted-shares/indianpotash/indianpotash.html',
        'indianpotash': 'unlisted-shares/indianpotash/indianpotash.html',
        'versuni': 'unlisted-shares/versuni/versuni.html',
        'assam-carbon': 'unlisted-shares/assamcarbon/assamcarbon.html',
        'assamcarbon': 'unlisted-shares/assamcarbon/assamcarbon.html',
        'goodluck-green': 'unlisted-shares/goodluckgreen/goodluckgreen.html',
        'goodluckgreen': 'unlisted-shares/goodluckgreen/goodluckgreen.html',
        'milton-cycle': 'unlisted-shares/miltoncycle/miltoncycle.html',
        'miltoncycle': 'unlisted-shares/miltoncycle/miltoncycle.html',
        'schneider-electric': 'unlisted-shares/schneiderelectric/schneiderelectric.html',
        'schneiderelectric': 'unlisted-shares/schneiderelectric/schneiderelectric.html',
        'elofic': 'unlisted-shares/elofic/elofic.html',
        'hella-lighting': 'unlisted-shares/hellalighting/hellalighting.html',
        'hellalighting': 'unlisted-shares/hellalighting/hellalighting.html',
        'india-carbon': 'unlisted-shares/indiacarbon/indiacarbon.html',
        'indiacarbon': 'unlisted-shares/indiacarbon/indiacarbon.html',
        'philips-india': 'unlisted-shares/philipsindia/philipsindia.html',
        'philipsindia': 'unlisted-shares/philipsindia/philipsindia.html',
        'icl-fincorp': 'unlisted-shares/iclfincorp/iclfincorp.html',
        'iclfincorp': 'unlisted-shares/iclfincorp/iclfincorp.html',
        'martin-harris': 'unlisted-shares/martinharris/martinharris.html',
        'martinharris': 'unlisted-shares/martinharris/martinharris.html',
        'rrp-electronics': 'unlisted-shares/rrpelectronics/rrpelectronics.html',
        'rrpelectronics': 'unlisted-shares/rrpelectronics/rrpelectronics.html',
        'signify': 'unlisted-shares/signify/signify.html',
        'gh2-solar': 'unlisted-shares/gh2solar/gh2solar.html',
        'gh2solar': 'unlisted-shares/gh2solar/gh2solar.html',
        'san-eng': 'unlisted-shares/saneng/saneng.html',
        'saneng': 'unlisted-shares/saneng/saneng.html',
        'fino-paytech': 'unlisted-shares/finopaytech/finopaytech.html',
        'finopaytech': 'unlisted-shares/finopaytech/finopaytech.html',
        'ramaraju-mills': 'unlisted-shares/ramarajumills/ramarajumills.html',
        'ramarajumills': 'unlisted-shares/ramarajumills/ramarajumills.html',
        'roop-ultrasonix': 'unlisted-shares/roopultrasonix/roopultrasonix.html',
        'roopultrasonix': 'unlisted-shares/roopultrasonix/roopultrasonix.html',
        'sri-vishnu-shankar': 'unlisted-shares/srivishnushankar/srivishnushankar.html',
        'srivishnushankar': 'unlisted-shares/srivishnushankar/srivishnushankar.html',
        'mil-industries': 'unlisted-shares/milindustries/milindustries.html',
        'milindustries': 'unlisted-shares/milindustries/milindustries.html',
        'lava-intl': 'unlisted-shares/lavaintl/lavaintl.html',
        'lavaintl': 'unlisted-shares/lavaintl/lavaintl.html',
        'hicks-thermometers': 'unlisted-shares/hicksthermometers/hicksthermometers.html',
        'hicksthermometers': 'unlisted-shares/hicksthermometers/hicksthermometers.html',
        'cs-electric': 'unlisted-shares/cselectric/cselectric.html',
        'cselectric': 'unlisted-shares/cselectric/cselectric.html',
        'empire-spices': 'unlisted-shares/empirespices/empirespices.html',
        'empirespices': 'unlisted-shares/empirespices/empirespices.html',
        'kannur-airport': 'unlisted-shares/kannurairport/kannurairport.html',
        'kannurairport': 'unlisted-shares/kannurairport/kannurairport.html',
        'mohindra-fasteners': 'unlisted-shares/mohindrafasteners/mohindrafasteners.html',
        'mohindrafasteners': 'unlisted-shares/mohindrafasteners/mohindrafasteners.html',
        'digvijay-finlease': 'unlisted-shares/digvijayfinlease/digvijayfinlease.html',
        'digvijayfinlease': 'unlisted-shares/digvijayfinlease/digvijayfinlease.html',
        'boat': 'unlisted-shares/boat/boat.html',
        'matrix-gas': 'unlisted-shares/matrixgas/matrixgas.html',
        'matrixgas': 'unlisted-shares/matrixgas/matrixgas.html',
        'onix-renewable': 'unlisted-shares/onixrenewable/onixrenewable.html',
        'onixrenewable': 'unlisted-shares/onixrenewable/onixrenewable.html',
        'big-basket': 'unlisted-shares/bigbasket/bigbasket.html',
        'bigbasket': 'unlisted-shares/bigbasket/bigbasket.html',
        'alternicq': 'unlisted-shares/alternicq/alternicq.html',
        'ring-plus-aqua': 'unlisted-shares/ringplusaqua/ringplusaqua.html',
        'ringplusaqua': 'unlisted-shares/ringplusaqua/ringplusaqua.html',
        'bvg-india': 'unlisted-shares/bvgindia/bvgindia.html',
        'bvgindia': 'unlisted-shares/bvgindia/bvgindia.html',
        'muthoot-fincorp': 'unlisted-shares/muthootfincorp/muthootfincorp.html',
        'muthootfincorp': 'unlisted-shares/muthootfincorp/muthootfincorp.html',
        'india-gold': 'unlisted-shares/indiagold/indiagold.html',
        'indiagold': 'unlisted-shares/indiagold/indiagold.html',
        'honeywell-electrical': 'unlisted-shares/honeywellelectrical/honeywellelectrical.html',
        'honeywellelectrical': 'unlisted-shares/honeywellelectrical/honeywellelectrical.html',
        'royalcare': 'unlisted-shares/royalcare/royalcare.html',
        'furlenco': 'unlisted-shares/furlenco/furlenco.html',
        'jupiter-intl': 'unlisted-shares/jupiterintl/jupiterintl.html',
        'jupiterintl': 'unlisted-shares/jupiterintl/jupiterintl.html',
        'axles-india': 'unlisted-shares/axlesindia/axlesindia.html',
        'axlesindia': 'unlisted-shares/axlesindia/axlesindia.html',
        'prisma-global': 'unlisted-shares/prismaglobal/prismaglobal.html',
        'prismaglobal': 'unlisted-shares/prismaglobal/prismaglobal.html',
        'veeda-clinical': 'unlisted-shares/veedaclinical/veedaclinical.html',
        'veedaclinical': 'unlisted-shares/veedaclinical/veedaclinical.html',
        'india-exposition': 'unlisted-shares/indiaexposition/indiaexposition.html',
        'indiaexposition': 'unlisted-shares/indiaexposition/indiaexposition.html',
        'ikf-finance': 'unlisted-shares/ikffinance/ikffinance.html',
        'ikffinance': 'unlisted-shares/ikffinance/ikffinance.html',
        'ncl-holdings': 'unlisted-shares/nclholdings/nclholdings.html',
        'nclholdings': 'unlisted-shares/nclholdings/nclholdings.html',
        'manipal-housing': 'unlisted-shares/manipalhousing/manipalhousing.html',
        'manipalhousing': 'unlisted-shares/manipalhousing/manipalhousing.html',
        '63sats': 'unlisted-shares/63sats/63sats.html',
        'berar-finance': 'unlisted-shares/berarfinance/berarfinance.html',
        'berarfinance': 'unlisted-shares/berarfinance/berarfinance.html',
        'madhur-iron': 'unlisted-shares/madhuriron/madhuriron.html',
        'madhuriron': 'unlisted-shares/madhuriron/madhuriron.html',
        's3v-vascular': 'unlisted-shares/s3vvascular/s3vvascular.html',
        's3vvascular': 'unlisted-shares/s3vvascular/s3vvascular.html',
        'mtandt-rentals': 'unlisted-shares/mtandtrentals/mtandtrentals.html',
        'mtandtrentals': 'unlisted-shares/mtandtrentals/mtandtrentals.html',
        'indusind-general': 'unlisted-shares/indusindgeneral/indusindgeneral.html',
        'indusindgeneral': 'unlisted-shares/indusindgeneral/indusindgeneral.html',
        'kusum-industrial-gases': 'unlisted-shares/kusumindustrialgases/kusumindustrialgases.html',
        'paymate-india': 'unlisted-shares/paymateindia/paymateindia.html',
        'ticker': 'unlisted-shares/tickerlimited/tickerlimited.html',
        'airlife-gases': 'unlisted-shares/airlifegases/airlifegases.html',
        'calcutta-stock-exchange': 'unlisted-shares/calcuttastockexchange/calcuttastockexchange.html',
        'down-town-hospital': 'unlisted-shares/downtownhospital/downtownhospital.html',
        'hindustan-times': 'unlisted-shares/hindustantimes/hindustantimes.html',
        'hvr-solar': 'unlisted-shares/hvrsolar/hvrsolar.html',
        'renfra-energy': 'unlisted-shares/renfraenergy/renfraenergy.html',
        'yogiji-digi': 'unlisted-shares/yogijidigi/yogijidigi.html',
        'core-energy': 'unlisted-shares/coreenergysystems/coreenergysystems.html',
        'jainam-broking': 'unlisted-shares/jainambroking/jainambroking.html',
        'gamma-rotors': 'unlisted-shares/gammarotors/gammarotors.html',
        'hinduja-leyland-finance': 'unlisted-shares/hindujaleylandfinance/hindujaleylandfinance.html',
        'claps-oiltech': 'unlisted-shares/clapsoiltech/clapsoiltech.html',
        'ctr-manufacturing': 'unlisted-shares/ctrmanufacturing/ctrmanufacturing.html',
        'etrav-tech': 'unlisted-shares/etravtech/etravtech.html',
        'galaxeye-space': 'unlisted-shares/galaxeyespace/galaxeyespace.html',
        'esl-steel': 'unlisted-shares/eslsteel/eslsteel.html',
        'hindustan-engineering': 'unlisted-shares/hindustanengineering/hindustanengineering.html',
        'bharat-nidhi': 'unlisted-shares/bharatnidhi/bharatnidhi.html',
        'yotta-data-services': 'unlisted-shares/yottadataservices/yottadataservices.html',
        'krasny-defence': 'unlisted-shares/krasnydefence/krasnydefence.html',
        'bharat-hotels': 'unlisted-shares/bharathotels/bharathotels.html',
        'veremax-technologies': 'unlisted-shares/veremaxtechnologies/veremaxtechnologies.html',
        'instaworld-foods': 'unlisted-shares/instaworldfoods/instaworldfoods.html'
    };

    // Map ISIN -> dedicated profile page (for both blocks and table scrips)
    const isinToScriptPage = {
        'INE0EEI01017': 'unlisted-shares/pharmed/pharmed.html',
        'INE178Z01013': 'unlisted-shares/goashipyard/goashipyard.html',
        'INE1CNX01019': 'unlisted-shares/shaktiinfra/shaktiinfra.html',
        'INE884Q01015': 'unlisted-shares/midlandmicro/midlandmicro.html',
        'INE03IE01018': 'unlisted-shares/miltoncycle/miltoncycle.html',
        'INE155D01018': 'unlisted-shares/schneiderelectric/schneiderelectric.html',
        'INE02YY01015': 'unlisted-shares/elofic/elofic.html',
        'INE431D01013': 'unlisted-shares/hellalighting/hellalighting.html',
        'INE743B01015': 'unlisted-shares/indiacarbon/indiacarbon.html',
        'INE01CY01013': 'unlisted-shares/iclfincorp/iclfincorp.html',
        'INE0UJK01018': 'unlisted-shares/rrpelectronics/rrpelectronics.html',
        'INE031H01012': 'unlisted-shares/saneng/saneng.html',
        'INE328E01027': 'unlisted-shares/ramarajumills/ramarajumills.html',
        'INE365Z01016': 'unlisted-shares/srivishnushankar/srivishnushankar.html',
        'INE651L01019': 'unlisted-shares/milindustries/milindustries.html',
        'INE923S01017': 'unlisted-shares/hicksthermometers/hicksthermometers.html',
        'INE052F01012': 'unlisted-shares/cselectric/cselectric.html',
        'INE041101010': 'unlisted-shares/empirespices/empirespices.html',
        'INE705H01011': 'unlisted-shares/mohindrafasteners/mohindrafasteners.html',
        'INE01US01017': 'unlisted-shares/digvijayfinlease/digvijayfinlease.html',
        'INE0PO201010': 'unlisted-shares/matrixgas/matrixgas.html',
        'INE058T01010': 'unlisted-shares/bigbasket/bigbasket.html',
        'INE435H01023': 'unlisted-shares/alternicq/alternicq.html',
        'INE093H01012': 'unlisted-shares/ringplusaqua/ringplusaqua.html',
        'INE257H01021': 'unlisted-shares/bvgindia/bvgindia.html',
        'INE848Y01014': 'unlisted-shares/honeywellelectrical/honeywellelectrical.html',
        'INE467C01027': 'unlisted-shares/jupiterintl/jupiterintl.html',
        'INE701C01011': 'unlisted-shares/axlesindia/axlesindia.html',
        'INE06DT01010': 'unlisted-shares/nclholdings/nclholdings.html',
        'INE028W01017': 'unlisted-shares/rkbglobal/rkbglobal.html',
        'INE894K01025': 'unlisted-shares/plindia/plindia.html',
        'INE1G8T01014': 'unlisted-shares/inoxneo/inoxneo.html',
        'INE19IG01027': 'unlisted-shares/goldisolar/goldisolar.html',
        'INE124N01039': 'unlisted-shares/skfinance/skfinance.html',
        'INE321A01020': 'unlisted-shares/inoxairproducts/inoxairproducts.html',
        'INE0HGT01012': 'unlisted-shares/s3vvascular/s3vvascular.html',
        'INE0BC201010': 'unlisted-shares/mtandtrentals/mtandtrentals.html',
        'INE124D01014': 'unlisted-shares/indusindgeneral/indusindgeneral.html',
        'INE146O01014': 'unlisted-shares/hindujaleylandfinance/hindujaleylandfinance.html',
        'INE0UGF01014': 'unlisted-shares/clapsoiltech/clapsoiltech.html',
        'INE372G01038': 'unlisted-shares/ctrmanufacturing/ctrmanufacturing.html',
        'INE0NQH01022': 'unlisted-shares/etravtech/etravtech.html',
        'INE11LE01015': 'unlisted-shares/galaxeyespace/galaxeyespace.html',
        'INE481K01021': 'unlisted-shares/eslsteel/eslsteel.html',
        'INE665C01026': 'unlisted-shares/hindustanengineering/hindustanengineering.html',
        'INE286F01016': 'unlisted-shares/bharatnidhi/bharatnidhi.html',
        'INE1ZSB01015': 'unlisted-shares/yottadataservices/yottadataservices.html',
        'INE0J8D01024': 'unlisted-shares/krasnydefence/krasnydefence.html',
        'INE466A01015': 'unlisted-shares/bharathotels/bharathotels.html',
        'INE1K1L01010': 'unlisted-shares/veremaxtechnologies/veremaxtechnologies.html',
        'INE0XMR01011': 'unlisted-shares/instaworldfoods/instaworldfoods.html',
        'INE0QHS01013': 'unlisted-shares/shayapolymers/shayapolymers.html',
        'INE838A01015': 'unlisted-shares/apollogreen/apollogreen.html',
        'INE06E501010': 'unlisted-shares/hellainfra/hellainfra.html',
        'INE0Q0K01019': 'unlisted-shares/rapido/rapido.html',
        'INE614R01014': 'unlisted-shares/tapariatools/tapariatools.html',
        'INE0DJ201029': 'unlisted-shares/apiholdings/apiholdings.html',
        'INE09FT01019': 'unlisted-shares/rrps4e/rrps4e.html',
        'INE0E4L01013': 'unlisted-shares/jaimata/jaimata.html',
        'INE06DH01023': 'unlisted-shares/ofbusiness/ofbusiness.html',
        'INE0SE901014': 'unlisted-shares/infobayai/infobayai.html',
        'INE13V701016': 'unlisted-shares/cosmicpv/cosmicpv.html',
        'INE0HAD01019': 'unlisted-shares/recyclekaro/recyclekaro.html',
        'INE1GFM01019': 'unlisted-shares/eiffilwater/eiffilwater.html',
        'INE495Y01014': 'unlisted-shares/proyuga/proyuga.html',
        'INE0H1U01025': 'unlisted-shares/sundropsenergia/sundropsenergia.html',
        'INE1BEQ01014': 'unlisted-shares/mavericksimulation/mavericksimulation.html',
        'INE0OUB01017': 'unlisted-shares/vivritinext/vivritinext.html',
        'INE0VL901028': 'unlisted-shares/soleos/soleos.html',
        'INE130H01012': 'unlisted-shares/abcorp/abcorp.html',
        'INE578E01019': 'unlisted-shares/aplmetals/aplmetals.html',
        'INE907C01022': 'unlisted-shares/aucklandinternational/aucklandinternational.html',
        'INE944K01010': 'unlisted-shares/avthomas/avthomas.html',
        'INE229F01024': 'unlisted-shares/bagrrysindia/bagrrysindia.html',
        'INE053B01019': 'unlisted-shares/boschchassissystems/boschchassissystems.html',
        'INE227E01013': 'unlisted-shares/camaccommercial/camaccommercial.html',
        'INE229E01019': 'unlisted-shares/coastalroadways/coastalroadways.html',
        'INE200F01017': 'unlisted-shares/dalmiabharatrefractories/dalmiabharatrefractories.html',
        'INE00H901015': 'unlisted-shares/deysmedical/deysmedical.html',
        'INE927X01018': 'unlisted-shares/elcidinvestments/elcidinvestments.html',
        'INE267F01024': 'unlisted-shares/englishindianclays/englishindianclays.html',
        'INE684E01015': 'unlisted-shares/easterninvestments/easterninvestments.html',
        'INE527A01014': 'unlisted-shares/gkndrivelineindia/gkndrivelineindia.html',
        'INE678L01012': 'unlisted-shares/indiancommodityexchange/indiancommodityexchange.html',
        'INE361G01015': 'unlisted-shares/jkinvestotrade/jkinvestotrade.html',
        'INE493C01015': 'unlisted-shares/kusumindustrialgases/kusumindustrialgases.html',
        'INE087D01013': 'unlisted-shares/maharajashreeumaidmills/maharajashreeumaidmills.html',
        'INE0QWL01025': 'unlisted-shares/aitmcventures/aitmcventures.html',
        'INE111G01014': 'unlisted-shares/jardinehenderson/jardinehenderson.html',
        'INE353T01015': 'unlisted-shares/johnoakeymohan/johnoakeymohan.html',
        'INE0V2L01016': 'unlisted-shares/qualityenviroengineers/qualityenviroengineers.html',
        'INE0NLL01017': 'unlisted-shares/gynofemhealthcare/gynofemhealthcare.html',
        'INE0RYY01014': 'unlisted-shares/apollofashioninternational/apollofashioninternational.html',
        'INE075T01014': 'unlisted-shares/flipkartindia/flipkartindia.html',
        'INE0MDG01016': 'unlisted-shares/blsx/blsx.html',
        'INE06NN01012': 'unlisted-shares/downtownhospital/downtownhospital.html',
        'INE404T01016': 'unlisted-shares/cremicafoodindustries/cremicafoodindustries.html',
        'INE1VD201014': 'unlisted-shares/gammarotors/gammarotors.html',
        'INE0JY501027': 'unlisted-shares/jainambroking/jainambroking.html',
        'INE0ZD001015': 'unlisted-shares/machintsolutions/machintsolutions.html',
        'INE0K3N01021': 'unlisted-shares/ecosurepulpmolding/ecosurepulpmolding.html',
        'INE0L7001038': 'unlisted-shares/absoluteprojectsindia/absoluteprojectsindia.html',
        'INE254X01017': 'unlisted-shares/eastindiapharmaceutical/eastindiapharmaceutical.html',
        'INE0PC101016': 'unlisted-shares/imperativebusinessventures/imperativebusinessventures.html',
        'INE0U3P01016': 'unlisted-shares/bootesimpextech/bootesimpextech.html',
        'INE03NO01017': 'unlisted-shares/mayasheelretailindia/mayasheelretailindia.html',
        'INE215A01016': 'unlisted-shares/merindlimited/merindlimited.html',
        'INE677G01014': 'unlisted-shares/nidecindiaprecisiontools/nidecindiaprecisiontools.html',
        'INE361N01011': 'unlisted-shares/parryagroindustries/parryagroindustries.html',
        'INE057F01011': 'unlisted-shares/pnbfinanceandindustries/pnbfinanceandindustries.html',
        'INE101F01017': 'unlisted-shares/premiercryogenics/premiercryogenics.html',
        'INE08J501021': 'unlisted-shares/paymateindia/paymateindia.html',
        'INE308U01017': 'unlisted-shares/inkellimited/inkellimited.html',
        'INE01LF01013': 'unlisted-shares/rootsmulticlean/rootsmulticlean.html',
        'INE826F01019': 'unlisted-shares/rydaksyndicate/rydaksyndicate.html',
        'INE038G01019': 'unlisted-shares/sabmillerindia/sabmillerindia.html',
        'INE467K01012': 'unlisted-shares/sealordcontainers/sealordcontainers.html',
        'INE569E01018': 'unlisted-shares/sicomlimited/sicomlimited.html',
        'INE528I01015': 'unlisted-shares/sprayengineeringdevices/sprayengineeringdevices.html',
        'INE786V01012': 'unlisted-shares/smilemicrofinance/smilemicrofinance.html',
        'INE420F01011': 'unlisted-shares/tstanes/tstanes.html',
        'INE162M01015': 'unlisted-shares/credoadvancedchemicals/credoadvancedchemicals.html',
        'INE0T0H01020': 'unlisted-shares/deltagalaxyengineering/deltagalaxyengineering.html',
        'INE00FO01027': 'unlisted-shares/vanazengineers/vanazengineers.html',
        'INE946D01010': 'unlisted-shares/hindustantimes/hindustantimes.html',
        'INE510I01013': 'unlisted-shares/calcuttastockexchange/calcuttastockexchange.html',
        'INE0U5I01016': 'unlisted-shares/solar91cleantech/solar91cleantech.html',
        'INE0JS401010': 'unlisted-shares/tickerlimited/tickerlimited.html',
        'INE0SRQ01020': 'unlisted-shares/yogijidigi/yogijidigi.html',
        'INE0G1R01014': 'unlisted-shares/shrenishares/shrenishares.html',
        'INE1LPG01028': 'unlisted-shares/renfraenergy/renfraenergy.html',
        'INE142401012': 'unlisted-shares/himalayanheli/himalayanheli.html',
        'INE404C01012': 'unlisted-shares/amolminechem/amolminechem.html',
        'INE0H2L01014': 'unlisted-shares/coreenergysystems/coreenergysystems.html',
        'INE1G0001017': 'unlisted-shares/airlifegases/airlifegases.html',
        'INE1NDM01010': 'unlisted-shares/hvrsolar/hvrsolar.html',
        'INE0T9101011': 'unlisted-shares/adiancetechnologies/adiancetechnologies.html',
        'INE0VWW01014': 'unlisted-shares/invadeagro/invadeagro.html',
        'INE2OKH01011': 'unlisted-shares/invademills/invademills.html'
    };
    companiesData.forEach(comp => {
        if (companyScriptPages[comp.id] && comp.isin) {
            isinToScriptPage[comp.isin.trim().toUpperCase()] = companyScriptPages[comp.id];
        }
    });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderTableScrips() {
        if (!tableWrap) return;

        const effectiveQuery = (tableSearchQuery || currentSearchQuery || '').trim().toLowerCase();
        const filtered = effectiveQuery
            ? tableScripsData.filter(item =>
                item.isin.toLowerCase().includes(effectiveQuery) ||
                item.name.toLowerCase().includes(effectiveQuery)
            )
            : tableScripsData;

        if (tableCounterDisplay) {
            tableCounterDisplay.textContent = `Showing ${filtered.length} of ${tableScripsData.length} Scrips`;
        }

        if (filtered.length === 0) {
            tableWrap.innerHTML = '';
            if (tableNoResultsMsg) tableNoResultsMsg.style.display = 'block';
            return;
        }
        if (tableNoResultsMsg) tableNoResultsMsg.style.display = 'none';

        const mid = Math.ceil(filtered.length / 2);
        const chunks = filtered.length > 1 ? [filtered.slice(0, mid), filtered.slice(mid)] : [filtered];

        tableWrap.innerHTML = chunks.map((chunk, chunkIdx) => {
            const startNum = chunkIdx === 0 ? 1 : mid + 1;
            const rowsHtml = chunk.map((item, idx) => {
                const sr = startNum + idx;
                const profileUrl = isinToScriptPage[item.isin];
                const safeName = escapeHtml(item.name);
                const safeIsin = escapeHtml(item.isin);
                const logoHtml = window.CompanyLogo
                    ? window.CompanyLogo.renderHtml({ isin: item.isin, name: item.name, variant: 'table', alt: item.name + ' Official Logo' })
                    : '';
                const nameCell = profileUrl
                    ? `<a href="${profileUrl}" class="table-company-link">${safeName}</a>`
                    : `<span class="table-company-name">${safeName}</span>`;
                const brandCell = logoHtml && !logoHtml.includes('company-logo-missing')
                    ? `<div class="table-company-brand"><span class="table-logo-thumb">${logoHtml}</span>${nameCell}</div>`
                    : nameCell;
                return `
                    <tr>
                        <td class="col-sr">${sr}</td>
                        <td class="col-isin"><span class="table-isin-code">${safeIsin}</span></td>
                        <td>${brandCell}</td>
                        <td class="col-action"><button type="button" class="btn-table-enquire" data-company="${safeName} (${safeIsin})">Enquire</button></td>
                    </tr>
                `;
            }).join('');

            return `
                <div class="unlisted-table-card">
                    <table class="unlisted-scrips-table" aria-label="Additional Unlisted Scrips ISIN Directory Part ${chunkIdx + 1}">
                        <thead>
                            <tr>
                                <th class="col-sr">#</th>
                                <th class="col-isin">ISIN No.</th>
                                <th>Company Name</th>
                                <th class="col-action">Action</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            `;
        }).join('');

        tableWrap.querySelectorAll('.btn-table-enquire').forEach(btn => {
            btn.addEventListener('click', () => {
                const companyLabel = btn.getAttribute('data-company');
                openEnquiryModal(companyLabel);
            });
        });

        if (typeof window.balanceDualTablePair === 'function') {
            window.balanceDualTablePair('#unlisted-scrips-table-wrap', '.unlisted-table-card', 1024);
        }
    }
    // Attach Click Handlers to Cards and Buttons
    function attachCardListeners() {
        const cards = gridContainer.querySelectorAll('.company-card');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.btn-card-enquire') || e.target.closest('.btn-card-details')) return;
                const id = card.getAttribute('data-id');
                if (companyScriptPages[id]) {
                    window.location.href = companyScriptPages[id];
                    return;
                }
                const comp = companiesData.find(c => c.id === id);
                if (comp) openDetailModal(comp);
            });
        });


        const enquireBtns = gridContainer.querySelectorAll('.btn-card-enquire');
        enquireBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const companyName = btn.getAttribute('data-company');
                openEnquiryModal(companyName);
            });
        });
    }

    // Open Detail Modal
    function openDetailModal(comp) {
        if (!detailModal) return;

        const logoEl = document.getElementById('modal-detail-logo');
        if (logoEl) {
            logoEl.src = (window.CompanyLogo && window.CompanyLogo.getSrc({ isin: comp.isin, id: comp.id, name: comp.name })) || comp.logo;
            logoEl.alt = `${comp.name} Official Logo`;
            logoEl.onerror = () => { logoEl.src = 'assets/meera_associates_logo.png'; };
        }
        document.getElementById('modal-detail-name').textContent = `#${comp.seqNo} • ${comp.name}`;
        document.getElementById('modal-detail-industry').textContent = `${comp.industry} | ISIN: ${comp.isin}`;
        document.getElementById('modal-detail-category').textContent = comp.category;
        document.getElementById('modal-detail-about').textContent = comp.about;
        document.getElementById('modal-detail-overview').textContent = comp.overview;

        const highlightsList = document.getElementById('modal-detail-highlights');
        if (highlightsList && comp.highlights) {
            const cleanHighlights = comp.highlights.filter(h => !h.toLowerCase().includes('price') && !h.includes('₹'));
            highlightsList.innerHTML = cleanHighlights.map(h => `<li><span class="highlight-bullet">✓</span> ${h}</li>`).join('');
        }

        // Populate Company-Specific FAQs in Modal
        const faqsListEl = document.getElementById('modal-detail-faqs-list');
        if (faqsListEl) {
            const companyFaqs = [
                {
                    q: `How do I buy unlisted shares of ${comp.shortName}?`,
                    a: `Contact Meera Associates at <a href="tel:+918983388881" style="color: #0284c7; font-weight: 700;">+91 89833 88881</a>. We confirm current lot sizing and pricing, verify your KYC and Demat Client Master List (CML), and transfer the shares directly into your Demat account under ISIN <strong>${comp.isin}</strong> within 24 business hours.`
                },
                {
                    q: `Can I sell my existing ${comp.shortName} shares to Meera Associates?`,
                    a: `<strong>Yes, prompt same-day bank settlement.</strong> Meera Associates buys existing ${comp.shortName} shares. Transfer the shares to our designated clearing Demat account via CDSL Easiest or NSDL, and funds are credited directly to your bank account via RTGS/NEFT on the exact same business day.`
                },
                {
                    q: `What is the official ISIN and Depository status of ${comp.shortName}?`,
                    a: `The official ISIN for ${comp.name} is <strong>${comp.isin}</strong>. The equity shares are fully dematerialized and eligible for custody across both NSDL and CDSL depositories.`
                },
                {
                    q: `Where will ${comp.shortName} shares reflect after purchase?`,
                    a: `After depository transfer, the shares appear under ISIN <strong>${comp.isin}</strong> in your existing broker Demat portfolio (Zerodha, Groww, Angel One, Upstox, HDFC, ICICI, etc.) and in your monthly NSDL/CDSL Consolidated Account Statement (CAS).`
                },
                {
                    q: `What happens if ${comp.shortName} executes an IPO?`,
                    a: `When the company files its DRHP and lists on the NSE or BSE, your pre-IPO Demat shares automatically transition into publicly traded listed shares under the designated listed ISIN, subject to SEBI's 6-month pre-IPO lock-in from commercial listing.`
                }
            ];

            faqsListEl.innerHTML = companyFaqs.map((faq, idx) => `
                <div class="modal-company-faq-item ${idx === 0 ? 'active' : ''}">
                    <button type="button" class="modal-company-faq-q" aria-expanded="${idx === 0}">
                        <span>${faq.q}</span>
                        <span class="modal-faq-arrow">▼</span>
                    </button>
                    <div class="modal-company-faq-a" style="${idx === 0 ? 'display: block;' : ''}">
                        <p style="margin: 0;">${faq.a}</p>
                    </div>
                </div>
            `).join('');

            // Attach accordion toggle to modal FAQ questions
            faqsListEl.querySelectorAll('.modal-company-faq-q').forEach(qBtn => {
                qBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const item = qBtn.closest('.modal-company-faq-item');
                    const ans = item.querySelector('.modal-company-faq-a');
                    const isActive = item.classList.contains('active');
                    
                    item.classList.toggle('active', !isActive);
                    if (ans) {
                        ans.style.display = isActive ? 'none' : 'block';
                    }
                });
            });
        }

        const modalEnquireBtn = document.getElementById('modal-detail-enquire-btn');
        if (modalEnquireBtn) {
            modalEnquireBtn.onclick = () => {
                closeDetailModal();
                openEnquiryModal(comp.name);
            };
        }

        detailModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDetailModal() {
        if (!detailModal) return;
        detailModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Open Enquiry Modal
    function openEnquiryModal(companyName, defaultMessage) {
        if (!enquiryModal) return;

        if (enquirySuccessMsg) {
            enquirySuccessMsg.style.display = 'none';
        }
        if (enquiryForm) {
            enquiryForm.style.display = 'block';
            enquiryForm.reset();
            if (enquiryCompanyInput) {
                enquiryCompanyInput.value = companyName || 'Unlisted Shares Enquiry';
            }
            if (defaultMessage) {
                const messageInput = document.getElementById('enquiry-user-message');
                if (messageInput) messageInput.value = defaultMessage;
            }
        }

        enquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeEnquiryModal() {
        if (!enquiryModal) return;
        enquiryModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Search Input Listener
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderCompanies();
            renderTableScrips();
        });
    }

    if (tableSearchInput) {
        tableSearchInput.addEventListener('input', (e) => {
            tableSearchQuery = e.target.value;
            renderTableScrips();
        });
    }

    // Filter Pills Listener
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category');
            renderCompanies();
        });
    });

    // Sort Dropdown Listener
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSortOrder = e.target.value;
            renderCompanies();
        });
    }

    // Modal Close Buttons & Backdrop Clicks
    if (detailModalClose) {
        detailModalClose.addEventListener('click', closeDetailModal);
    }
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) closeDetailModal();
        });
    }

    if (enquiryModalClose) {
        enquiryModalClose.addEventListener('click', closeEnquiryModal);
    }
    if (enquiryModal) {
        enquiryModal.addEventListener('click', (e) => {
            if (e.target === enquiryModal) closeEnquiryModal();
        });
    }

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDetailModal();
            closeEnquiryModal();
        }
    });

    // Form Submission
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = enquiryForm.querySelector('.enquiry-submit-btn');
            const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>⏳ Sending Enquiry...</span>';
            }

            const company = (document.getElementById('enquiry-company-name')?.value || '').trim();
            const name = (document.getElementById('enquiry-user-name')?.value || '').trim();
            const mobile = (document.getElementById('enquiry-user-mobile')?.value || '').trim();
            const email = (document.getElementById('enquiry-user-email')?.value || '').trim();
            const quantity = (document.getElementById('enquiry-user-quantity')?.value || '').trim();
            const message = (document.getElementById('enquiry-user-message')?.value || '').trim();

            const payload = {
                _subject: `Unlisted Shares Allocation Enquiry: ${company || 'General'} - ${name}`,
                "Target Company": company,
                "Full Name": name,
                "Mobile Number": mobile,
                "Email Address": email,
                "Quantity / Requirement": quantity || 'Standard Lot',
                "Message Details": message,
                "Source Page": "Unlisted Shares Directory Modal",
                "Submission Time": new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                _template: 'table',
                _captcha: 'false'
            };
            if (email) payload._replyto = email;

            try {
                await fetch('https://formsubmit.co/ajax/contact.meeraassociates@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
            } catch (err) {
                console.warn('Enquiry form submission notice:', err);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }
            }

            // Success Display
            if (enquiryForm) enquiryForm.style.display = 'none';
            if (enquirySuccessMsg) {
                enquirySuccessMsg.style.display = 'block';
            }
        });
    }

    // Hero & Banner Enquire Buttons
    if (heroEnquireBtn) {
        heroEnquireBtn.addEventListener('click', () => {
            openEnquiryModal('General Unlisted Shares Enquiry');
        });
    }

    if (bannerEnquireBtn) {
        bannerEnquireBtn.addEventListener('click', () => {
            openEnquiryModal('General Unlisted Shares Enquiry');
        });
    }

    // Initial Render
    renderCompanies();
    renderTableScrips();

    if (typeof window.balanceDualTablePair === 'function') {
        const rebalanceScripsTable = () => window.balanceDualTablePair('#unlisted-scrips-table-wrap', '.unlisted-table-card', 1024);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(rebalanceScripsTable);
        }
        window.addEventListener('resize', rebalanceScripsTable);
    }

    // Check for incoming query params or hash to auto-open enquiry modal (e.g. from Services tab)
    function handleIncomingEnquiryRoute() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const actionParam = (urlParams.get('action') || urlParams.get('type') || '').toLowerCase();
            const hash = (window.location.hash || '').toLowerCase();

            if (actionParam === 'buy' || hash === '#inquire-buy' || hash === '#buy') {
                setTimeout(() => {
                    openEnquiryModal('Buy Pre-IPO & Unlisted Shares Desk', 'Looking to buy unlisted shares. Please share current availability, lot sizes, and pricing.');
                }, 200);
            } else if (actionParam === 'sell' || hash === '#inquire-sell' || hash === '#sell') {
                setTimeout(() => {
                    openEnquiryModal('Sell Unlisted Shares Desk', 'Looking to liquidate unlisted shares holdings. Please share current market valuation quote and off-market settlement process.');
                }, 200);
            } else if (hash === '#enquire' || actionParam === 'enquire') {
                setTimeout(() => {
                    openEnquiryModal('General Unlisted Shares Enquiry');
                }, 200);
            }
        } catch (e) {
            console.error('Error handling route params:', e);
        }
    }

    handleIncomingEnquiryRoute();
    window.addEventListener('hashchange', handleIncomingEnquiryRoute);
});
