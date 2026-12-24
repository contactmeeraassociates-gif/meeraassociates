#!/usr/bin/env python3
"""
Programmatic SEO Company Page & Sitemap Generator for Meera Associates.
Reads company records from unlisted-shares.js and generates clean, static
HTML pages under /unlisted-shares/{slug}-unlisted-shares.html, plus
rebuilds sitemap.xml with all root, blog, local, and programmatic pages.
"""

from __future__ import annotations

import datetime
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
UNLISTED_JS = ROOT / "unlisted-shares.js"
OUT_DIR = ROOT / "unlisted-shares"
SITEMAP_PATH = ROOT / "sitemap.xml"
DOMAIN = "https://www.meeraassociates.com"


def slugify(text: str) -> str:
    s = re.sub(r"\([^)]*\)", "", text.lower())
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    if not s.endswith("unlisted-shares"):
        s = f"{s}-unlisted-shares"
    return s


def parse_companies(js_text: str) -> list[dict[str, str]]:
    companies: list[dict[str, str]] = []
    seen_isin: set[str] = set()
    seen_slug: set[str] = set()

    c_match = re.search(r"const companiesData = \[(.*?)\];\s*// Extended", js_text, re.S)
    if c_match:
        for block in re.findall(r"\{[^{}]*\}", c_match.group(1), re.S):
            id_m = re.search(r"id:\s*'([^']+)'", block)
            name_m = re.search(r"name:\s*'((?:\\'|[^'])+)'", block)
            isin_m = re.search(r"isin:\s*'([^']+)'", block)
            cat_m = re.search(r"category:\s*'([^']+)'", block)
            ind_m = re.search(r"industry:\s*'((?:\\'|[^'])+)'", block)
            if name_m and isin_m:
                name = name_m.group(1).replace("\\'", "'").strip()
                isin = isin_m.group(1).strip().upper()
                slug = slugify(name)
                if slug in seen_slug:
                    slug = f"{slug}-{isin.lower()}"
                seen_isin.add(isin)
                seen_slug.add(slug)
                companies.append(
                    {
                        "id": id_m.group(1) if id_m else slug,
                        "name": name,
                        "isin": isin,
                        "category": cat_m.group(1) if cat_m else "Unlisted Equity",
                        "industry": ind_m.group(1).replace("\\'", "'") if ind_m else "Private Enterprise",
                        "slug": slug,
                    }
                )

    t_match = re.search(r"const rawTableScripsData = \[(.*?)\];", js_text, re.S)
    if t_match:
        for isin_raw, name_raw in re.findall(
            r"\{\s*isin:\s*'([^']+)',\s*name:\s*'((?:\\'|[^'])+)'\s*\}", t_match.group(1)
        ):
            isin = isin_raw.strip().upper()
            name = name_raw.replace("\\'", "'").strip()
            if isin in seen_isin:
                continue
            slug = slugify(name)
            if slug in seen_slug:
                slug = f"{slug}-{isin.lower()}"
            seen_isin.add(isin)
            seen_slug.add(slug)
            companies.append(
                {
                    "id": slug,
                    "name": name,
                    "isin": isin,
                    "category": "Unlisted Equity",
                    "industry": "Unlisted / Pre-IPO Enterprise",
                    "slug": slug,
                }
            )
    return companies


def render_page(comp: dict[str, str]) -> str:
    name_esc = html.escape(comp["name"])
    isin_esc = html.escape(comp["isin"])
    cat_esc = html.escape(comp["category"])
    ind_esc = html.escape(comp["industry"])
    slug = comp["slug"]
    page_url = f"{DOMAIN}/unlisted-shares/{slug}.html"

    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{DOMAIN}/"},
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Unlisted Shares",
                        "item": f"{DOMAIN}/unlisted-shares.html",
                    },
                    {"@type": "ListItem", "position": 3, "name": comp["name"], "item": page_url},
                ],
            },
            {
                "@type": "Organization",
                "@id": f"{DOMAIN}/#organization",
                "name": "Meera Associates",
                "url": f"{DOMAIN}/",
            },
        ],
    }
    ld_json = json.dumps(ld, ensure_ascii=False)
    wa_text = html.escape(
        f"Hello Meera Associates, I would like a live quote for {comp['name']} (ISIN: {comp['isin']}) unlisted shares."
    )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TNZ6PT99"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{name_esc} Unlisted Share Price, ISIN &amp; Pre-IPO Details | Meera Associates</title>
    <meta name="description" content="Buy or sell {name_esc} unlisted shares in India. Check {name_esc} share price, ISIN ({isin_esc}), company profile, business overview, and off-market transfer process.">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{page_url}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="{name_esc} Unlisted Share Price, ISIN &amp; Pre-IPO Details | Meera Associates">
    <meta property="og:description" content="Buy or sell {name_esc} unlisted shares in India. Check {name_esc} share price, ISIN ({isin_esc}), company profile, business overview, and off-market transfer process.">
    <meta property="og:url" content="{page_url}">
    <meta property="og:site_name" content="Meera Associates">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="{name_esc} Unlisted Shares | Meera Associates">
    <meta name="twitter:description" content="Buy or sell {name_esc} unlisted shares (ISIN: {isin_esc}) via compliant off-market NSDL/CDSL transfers at Meera Associates.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../styles.css">
    <link rel="stylesheet" href="../chatbot.css">
    <link rel="stylesheet" href="../scripts/scrip-detail.css">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon.png">
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <script type="application/ld+json">{ld_json}</script>
</head>
<body>
    <div id="mouse-light-follower"></div>
    <header class="navbar" id="main-header">
        <div class="nav-container">
            <a href="../index.html" class="logo" aria-label="Meera Associates">
                <img src="../assets/meera_associates_logo.png" alt="Meera Associates Logo" class="site-logo-img" width="260" height="77">
            </a>
            <nav class="nav-menu" id="nav-menu">
                <a href="../index.html" class="nav-link">Home</a>
                <a href="../about.html" class="nav-link">About Us</a>
                <a href="../services.html" class="nav-link">Services</a>
                <a href="../unlisted-shares.html" class="nav-link active">Unlisted Shares</a>
                <a href="../upcoming-ipos.html" class="nav-link">Upcoming IPO's</a>
                <a href="../resources.html" class="nav-link">Media</a>
                <a href="../contact.html" class="nav-link">Contact Us</a>
            </nav>
            <div class="nav-actions">
                <button type="button" class="hamburger" id="hamburger-btn" aria-label="Toggle Menu"><span></span><span></span><span></span></button>
            </div>
        </div>
    </header>

    <main class="scrip-page-wrap">
        <section class="scrip-hero">
            <div class="scrip-hero-container">
                <nav class="scrip-breadcrumbs" aria-label="Breadcrumb">
                    <a href="../index.html">Home</a>
                    <span class="crumb-sep">/</span>
                    <a href="../unlisted-shares.html">Unlisted Shares</a>
                    <span class="crumb-sep">/</span>
                    <span style="color: #ffffff; font-weight: 600;">{name_esc}</span>
                </nav>
                <div class="scrip-hero-badge"><span class="pulse-dot"></span>{cat_esc} &bull; {ind_esc}</div>
                <h1 class="scrip-hero-title">{name_esc} Unlisted Shares</h1>
                <p class="scrip-hero-subtitle">Facilitated off-market NSDL and CDSL Demat transfers for {name_esc} unlisted shares (ISIN: {isin_esc}) in India.</p>
                <div class="scrip-metrics-strip">
                    <div class="scrip-metric-card">
                        <span class="scrip-metric-label">Sector</span>
                        <span class="scrip-metric-value" style="font-size: 1.2rem;">{cat_esc}</span>
                        <span class="scrip-metric-sub">{ind_esc}</span>
                    </div>
                    <div class="scrip-metric-card">
                        <span class="scrip-metric-label">ISIN Depository Code</span>
                        <span class="scrip-metric-value" style="font-size: 1.15rem; font-family: monospace; color: #38bdf8;">{isin_esc}</span>
                        <span class="scrip-metric-sub">NSDL / CDSL Off-Market Eligible</span>
                    </div>
                    <div class="scrip-metric-card">
                        <span class="scrip-metric-label">Indicative Share Price</span>
                        <span class="scrip-metric-value" style="font-size: 1.1rem;">Available on Request</span>
                        <span class="scrip-metric-sub">Contact Desk for Live Quote</span>
                    </div>
                </div>
            </div>
        </section>

        <div class="scrip-main-grid">
            <div class="scrip-content-col">
                <section class="scrip-card" id="company-profile">
                    <div class="scrip-card-header">
                        <h2 class="scrip-card-title">{name_esc} Company Profile &amp; Business Overview</h2>
                        <span class="scrip-card-tag">{cat_esc}</span>
                    </div>
                    <div class="scrip-prose">
                        <p>{name_esc} operates in the {ind_esc} segment ({cat_esc}). Investors looking to buy or sell {name_esc} unlisted shares can transact through compliant bilateral off-market depository transfers via NSDL or CDSL.</p>
                        <p>Meera Associates facilitates verified counterparty matching, KYC documentation, and Demat settlement for private company shares across India.</p>
                    </div>
                </section>

                <section class="scrip-card" id="share-information">
                    <div class="scrip-card-header">
                        <h2 class="scrip-card-title">{name_esc} Share Information &amp; ISIN ({isin_esc})</h2>
                        <span class="scrip-card-tag">Share Details</span>
                    </div>
                    <table class="scrip-table" aria-label="{name_esc} Share Information">
                        <tbody>
                            <tr><td class="td-label">Company Name</td><td class="td-val">{name_esc}</td></tr>
                            <tr><td class="td-label">ISIN Number</td><td class="td-val">{isin_esc}</td></tr>
                            <tr><td class="td-label">Sector / Industry</td><td class="td-val">{cat_esc} &mdash; {ind_esc}</td></tr>
                            <tr><td class="td-label">Indicative Share Price</td><td class="td-val">Contact Desk for Live Quote</td></tr>
                            <tr><td class="td-label">Settlement Mode</td><td class="td-val">Offline Off-Market NSDL / CDSL Demat Transfer</td></tr>
                        </tbody>
                    </table>
                </section>

                <section class="scrip-card" id="financial-performance">
                    <div class="scrip-card-header">
                        <h2 class="scrip-card-title">{name_esc} Financial Performance, Revenue &amp; Net Profit</h2>
                        <span class="scrip-card-tag">Financials</span>
                    </div>
                    <table class="scrip-table" aria-label="{name_esc} Financial Summary">
                        <thead>
                            <tr><th>Metric</th><th>Latest Reported</th></tr>
                        </thead>
                        <tbody>
                            <tr><td class="td-label">Revenue</td><td class="td-val">Available on Request (Audited MCA Filings)</td></tr>
                            <tr><td class="td-label">Net Profit (PAT)</td><td class="td-val">Available on Request (Audited MCA Filings)</td></tr>
                            <tr><td class="td-label">Live Lot Availability &amp; Quote</td><td class="td-val">Contact Desk for Live Quote</td></tr>
                        </tbody>
                    </table>
                </section>

                <section class="scrip-card" id="promoters-annual-report">
                    <div class="scrip-card-header">
                        <h2 class="scrip-card-title">{name_esc} Promoters &amp; Annual Report</h2>
                        <span class="scrip-card-tag">Governance</span>
                    </div>
                    <div class="scrip-prose">
                        <p>Promoter shareholding details and audited annual reports for {name_esc} (ISIN: {isin_esc}) are available through official Ministry of Corporate Affairs (MCA) filings or on request from our desk.</p>
                    </div>
                </section>

                <section class="scrip-card" id="buy-sell-process">
                    <div class="scrip-card-header">
                        <h2 class="scrip-card-title">How to Buy or Sell {name_esc} Pre-IPO Shares</h2>
                        <span class="scrip-card-tag">Transaction Process</span>
                    </div>
                    <div class="scrip-prose">
                        <p>Review our <a href="/services.html#buy-process">step-by-step unlisted share buying and selling process</a>, verify your Demat Client Master List (CML), and complete settlement via RTGS/NEFT and NSDL/CDSL off-market transfer.</p>
                    </div>
                    <div class="meera-inline-cta">
                        <h3>Contact Desk for Live Quote on {name_esc}</h3>
                        <p>Call or WhatsApp <strong>+91 89833 88881</strong> for current lot availability and indicative off-market pricing under ISIN <strong>{isin_esc}</strong>.</p>
                        <div class="meera-inline-actions">
                            <a href="https://wa.me/918983388881?text={wa_text}" target="_blank" rel="noopener noreferrer" class="meera-inline-btn whatsapp">WhatsApp +91 89833 88881</a>
                            <a href="/services.html#buy-process" class="meera-inline-btn enquire">View Buy/Sell Process</a>
                            <a href="../contact.html" class="meera-inline-btn contact">Contact Desk</a>
                        </div>
                    </div>
                </section>
            </div>

            <aside class="scrip-sidebar">
                <div class="sidebar-trade-card">
                    <span class="sidebar-trade-tag">&#9679; Off-Market Demat Active</span>
                    <h3 class="sidebar-trade-title">Contact Desk for Live Quote</h3>
                    <p class="sidebar-trade-desc">Facilitating {name_esc} ({isin_esc}) via compliant offline NSDL / CDSL transfers.</p>
                    <a href="https://wa.me/918983388881?text={wa_text}" target="_blank" rel="noopener noreferrer" class="sidebar-btn-wa">WhatsApp +91 89833 88881</a>
                    <a href="tel:+918983388881" class="sidebar-btn-call">Call +91 89833 88881</a>
                    <a href="../unlisted-shares.html" class="sidebar-btn-enquire">All Unlisted Shares</a>
                </div>
            </aside>
        </div>
    </main>

    <footer class="footer">
        <div class="container footer-disclaimer-wrap">
            <div class="footer-disclaimer-card">
                <div class="footer-disclaimer-header"><span class="f-disc-badge">Regulatory Notice</span><strong>Important Investor Information</strong></div>
                <p>Meera Associates facilitates transactions strictly through compliant offline depository transfer mechanisms (NSDL / CDSL) between consenting parties. Every transaction is purely a private agreement between two consenting parties in compliance with applicable laws.</p>
                <p style="margin-top: 8px;">Investments in Unlisted Securities and PRE-IPO shares carry illiquidity and heavy price volatility risk. Investor must conduct their own individual research before investing.</p>
                <div class="footer-disclaimer-note">As per SEBI regulations, unlisted shares cannot be traded online on any exchange portal, and this website is not a stock exchange, trading terminal, or broking platform.</div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="container footer-bottom-container">
                <p class="copyright-text">&copy; 2026 Meera Associates. All Rights Reserved. Spearheaded by JasbirSingh Dhawda.</p>
                <div class="footer-bottom-links">
                    <a href="../about.html" class="f-bottom-link">About Us</a>
                    <span class="f-sep">&bull;</span>
                    <a href="../terms.html" class="f-bottom-link">Terms &amp; Conditions</a>
                    <span class="f-sep">&bull;</span>
                    <a href="../services.html#faq" class="f-bottom-link">FAQ</a>
                    <span class="f-sep">&bull;</span>
                    <a href="../contact.html" class="f-bottom-link">Contact Us</a>
                </div>
            </div>
        </div>
    </footer>

    <script src="../script.js"></script>
    <script src="../chatbot-kb.js"></script>
    <script src="../chatbot.js"></script>
</body>
</html>
"""


def rebuild_sitemap(programmatic_slugs: list[str]) -> None:
    today = datetime.date.today().isoformat()
    urls: list[tuple[str, str]] = [
        (f"{DOMAIN}/", "1.0"),
        (f"{DOMAIN}/unlisted-shares.html", "1.0"),
        (f"{DOMAIN}/unlisted-shares-pune.html", "0.9"),
        (f"{DOMAIN}/services.html", "0.9"),
        (f"{DOMAIN}/about.html", "0.8"),
        (f"{DOMAIN}/contact.html", "0.8"),
        (f"{DOMAIN}/upcoming-ipos.html", "0.8"),
        (f"{DOMAIN}/blogs.html", "0.8"),
        (f"{DOMAIN}/blog-unlisted-shares-taxation-india.html", "0.8"),
        (f"{DOMAIN}/blog-sell-esop-unlisted-shares.html", "0.8"),
        (f"{DOMAIN}/blog-listed-vs-unlisted-shares.html", "0.8"),
        (f"{DOMAIN}/nsdl-ideas-guide.html", "0.7"),
        (f"{DOMAIN}/cdsl-easiest-guide.html", "0.7"),
        (f"{DOMAIN}/resources.html", "0.7"),
        (f"{DOMAIN}/news.html", "0.7"),
        (f"{DOMAIN}/videos.html", "0.7"),
        (f"{DOMAIN}/terms.html", "0.5"),
    ]
    for slug in programmatic_slugs:
        urls.append((f"{DOMAIN}/unlisted-shares/{slug}.html", "0.7"))
    for scrip_file in sorted((ROOT / "scripts").rglob("*.html")):
        rel = scrip_file.relative_to(ROOT).as_posix()
        urls.append((f"{DOMAIN}/{rel}", "0.6"))

    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for loc, prio in urls:
        lines.extend(
            [
                "  <url>",
                f"    <loc>{loc}</loc>",
                f"    <lastmod>{today}</lastmod>",
                "    <changefreq>weekly</changefreq>",
                f"    <priority>{prio}</priority>",
                "  </url>",
            ]
        )
    lines.append("</urlset>")
    SITEMAP_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    js_text = UNLISTED_JS.read_text(encoding="utf-8")
    companies = parse_companies(js_text)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    slugs: list[str] = []
    for comp in companies:
        out_file = OUT_DIR / f"{comp['slug']}.html"
        out_file.write_text(render_page(comp), encoding="utf-8")
        slugs.append(comp["slug"])
    rebuild_sitemap(slugs)
    print(f"Generated {len(slugs)} company pages in {OUT_DIR} and updated {SITEMAP_PATH}.")


if __name__ == "__main__":
    main()
