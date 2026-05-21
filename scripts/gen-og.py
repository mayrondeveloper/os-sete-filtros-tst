#!/usr/bin/env python3
"""Gera a OG image (1200x630) usando Playwright a partir de um template HTML."""
from playwright.sync_api import sync_playwright
import os

HTML = """<!DOCTYPE html>
<html>
<head>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500&family=Inter+Tight:wght@500;600;700&display=swap">
<style>
  html, body { margin: 0; padding: 0; }
  body {
    font-family: 'Inter Tight', sans-serif;
    background: #0B1220;
    color: #E8E6E1;
  }
  .page {
    width: 1200px; height: 630px;
    background: #0B1220;
    background-image:
      radial-gradient(ellipse 60% 50% at 75% 0%, rgba(201,169,97,0.08), transparent 60%),
      radial-gradient(ellipse 80% 60% at 20% 100%, rgba(11,18,32,0.6), transparent 70%);
    padding: 56px 72px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .grain::before {
    content: '';
    position: absolute; inset: 0;
    pointer-events: none;
    opacity: 0.04;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
    background-size: 200px 200px;
    mix-blend-mode: overlay;
  }
  .roman {
    position: absolute;
    top: -100px;
    right: -40px;
    font-family: 'Fraunces', serif;
    font-style: italic;
    font-size: 680px;
    line-height: 1;
    color: rgba(201, 169, 97, 0.07);
    user-select: none;
    font-weight: 600;
    z-index: 1;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 14px;
    position: relative;
    z-index: 2;
  }
  .seal { color: #C9A961; }
  .brand {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    color: #E8E6E1;
    line-height: 1;
  }
  .brand-sub {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: #C9A961;
    font-weight: 600;
    margin-top: 4px;
  }
  .middle { position: relative; z-index: 2; }
  .eyebrow {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: #C9A961;
    font-weight: 600;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .eyebrow-line {
    display: inline-block;
    width: 40px;
    height: 1px;
    background: rgba(201, 169, 97, 0.6);
  }
  h1 {
    font-family: 'Fraunces', serif;
    font-size: 132px;
    line-height: 0.95;
    font-weight: 600;
    letter-spacing: -0.03em;
    margin: 0;
    color: #E8E6E1;
  }
  h1 em { font-style: normal; color: #C9A961; }
  .bottom {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-top: 1px solid rgba(201, 169, 97, 0.3);
    padding-top: 18px;
  }
  .meta {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    color: #E8E6E1;
    font-feature-settings: "tnum";
  }
  .meta + .meta { margin-left: 60px; }
  .meta-row { display: flex; }
  .meta-label {
    font-family: 'Inter Tight', sans-serif;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: #6B7280;
    margin-right: 12px;
    align-self: center;
    font-weight: 600;
  }
  .gold { color: #C9A961; }
  .right-meta {
    text-align: right;
  }
  .right-meta .micro {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: #C9A961;
    font-weight: 600;
  }
</style>
</head>
<body>
<div class="page grain">
  <div class="roman">VII</div>

  <div class="top">
    <svg class="seal" width="56" height="56" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <text x="32" y="40" text-anchor="middle" font-family="Fraunces" font-style="italic" font-size="28" fill="currentColor">R</text>
    </svg>
    <div>
      <div class="brand">Russomano</div>
      <div class="brand-sub">Educação</div>
    </div>
  </div>

  <div class="middle">
    <p class="eyebrow"><span class="eyebrow-line"></span>Evento Gratuito · 4 Sessões ao Vivo</p>
    <h1>Os 7&nbsp;<em>Filtros</em><br>do TST</h1>
  </div>

  <div class="bottom">
    <div class="meta-row">
      <div class="meta"><span class="meta-label">Início</span>08.<span class="gold">JUN</span>.2026</div>
      <div class="meta"><span class="meta-label">Investimento</span><span class="gold">Gratuito</span></div>
    </div>
    <div class="right-meta">
      <div class="micro">russomanoeducacao.com.br/7filtros</div>
    </div>
  </div>
</div>
</body>
</html>
"""

out = os.path.join(os.path.dirname(__file__), '..', 'src', 'img', 'og.jpg')
out = os.path.abspath(out)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
    page = ctx.new_page()
    page.set_content(HTML, wait_until='networkidle')
    page.wait_for_timeout(2000)  # fonts
    page.screenshot(path=out, type='jpeg', quality=88, clip={'x': 0, 'y': 0, 'width': 1200, 'height': 630})
    browser.close()

print(f'✓ {out} ({os.path.getsize(out)//1024}KB)')
