---
layout: default
title: Schema & Data Standards
description: Engineering conventions, file format specifications, and CC0-1.0 licensing standards across Brandon Datasets repositories.
permalink: /about/
---

<section class="hero hero-compact">
  <div class="hero-grid-pattern" aria-hidden="true"></div>
  <div class="container">
    <div class="eyebrow-row">
      <span class="status-dot" aria-hidden="true"></span>
      <span class="eyebrow-text">DOCUMENTATION &amp; GOVERNANCE</span>
    </div>
    <h1>Schema &amp; Quality Standards</h1>
    <p class="hero-subtitle">
      Every repository in the Brandon Datasets organization adheres to uniform formatting, encoding, and licensing rules so downstream pipelines remain predictable.
    </p>
  </div>
</section>

<main id="main-content" class="container prose-container">
  <div class="prose-card">
    <h2>1. Repository Layout</h2>
    <p>Each dataset repository maintains a standardized structure:</p>
    <ul>
      <li><code>data/</code> — Canonical machine-readable exports (<code>.json</code>, <code>.csv</code>, <code>.geojson</code>, <code>.xlsx</code>, <code>.txt</code>).</li>
      <li><code>docs/</code> — Optional GitHub Pages interactive web explorer (such as <a href="{{ '/tech-jobs/' | relative_url }}"><code>/tech-jobs/</code></a>).</li>
      <li><code>README.md</code> — Schema field definitions, record counts, update history, and usage snippets.</li>
      <li><code>LICENSE</code> — Full text of the CC0 1.0 Universal Public Domain Dedication.</li>
    </ul>

    <h2>2. Formatting &amp; Identifier Conventions</h2>
    <ul>
      <li><strong>Encoding:</strong> All text-based files use UTF-8 without BOM and Unix line endings (<code>LF</code>).</li>
      <li><strong>Naming:</strong> JSON keys and CSV column headers use lowercase <code>snake_case</code>.</li>
      <li><strong>Standards Alignment:</strong> Geographic and financial entities map to canonical ISO standards where applicable (ISO 3166-1 country codes, ISO 4217 currencies, IATA/ICAO aviation designators, SPDX license identifiers, and IANA HTTP status codes).</li>
      <li><strong>Spatial Data:</strong> Geographic datasets follow RFC 7946 GeoJSON with WGS 84 (<code>EPSG:4326</code>) coordinates in <code>[longitude, latitude]</code> order.</li>
    </ul>

    <h2>3. Public Domain Licensing (CC0-1.0)</h2>
    <p>
      All datasets published under <code>brandondatasets</code> are dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0 Universal</a>. You may copy, modify, bundle into commercial software, train models on, and redistribute the data without asking permission or providing attribution.
    </p>
  </div>
</main>
