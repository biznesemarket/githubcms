---
title: "About the Project — GitHub CMS Free"
description: "An open-source platform for creating static sites on Markdown and Vue 3. Learn our mission, principles, and why we abandoned databases."
slug: "about"
date: "2026-05-21"
updated: "2026-05-23"
author: "GitHub CMS Team"
layout: "page"
schema_type: "AboutPage"
tags: ["about", "github-cms", "open-source", "static-site"]
--- 

<!-- ===== HERO BLOCK ===== -->
<section style="padding:100px 0 80px; text-align:center; background:linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); color:#fff; border-bottom:1px solid rgba(255,255,255,0.05)">
  <div class="container">
    <div style="display:inline-block; background:rgba(124,58,237,0.15); border:1px solid rgba(124,58,237,0.4); color:#c4b5fd; padding:6px 20px; border-radius:30px; font-size:12px; font-weight:800; letter-spacing:1px; margin-bottom:24px; text-transform:uppercase;"> OPEN SOURCE · DEMO FREE </div>
    <h1 style="font-size:48px; font-weight:800; line-height:1.15; margin-bottom:24px; letter-spacing:-1px;"> We make the web <span style="color:#a855f7">predictable</span> </h1>
    <p style="font-size:18px; max-width:680px; margin:0 auto; color:#cbd5e1; line-height:1.7; font-weight:400;"> GitHub CMS Free is a manifesto against bloated platforms. We prove that a fast, SEO-optimized site doesn't need heavy admin panels, databases, or a constant struggle with vulnerabilities. </p>
  </div>
</section>

<!-- ===== MISSION & ORIGIN (GRID INSTEAD OF IMAGES) ===== -->
<section style="padding:80px 0; background:#f8fafc">
  <div class="container">
    <div class="row g-4"> 
      <!-- Mission Block -->
      <div class="col-lg-6">
        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:24px; padding:48px; height:100%; box-shadow:0 10px 30px rgba(15,23,42,0.03)">
          <div style="width:48px; height:48px; background:rgba(124,58,237,0.1); color:#7c3aed; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:24px;">🎯</div>
          <h2 style="font-size:28px; font-weight:800; color:#0f172a; margin-bottom:16px; line-height:1.3;">Our mission: give control back to site owners</h2>
          <p style="color:#475569; font-size:16px; line-height:1.8; margin-bottom:16px;"> The modern web has become too complex. Business owners and developers are forced to pay for site builder subscriptions, configure caching, update plugins, and worry about the security of SQL databases. </p>
          <p style="color:#475569; font-size:16px; line-height:1.8; margin:0;"> We are taking the process back to basics. You write text in Markdown, commit it to Git, and the system automatically builds a lightning-fast HTML site with perfect technical SEO. No magic — just pure engineering. </p>
        </div>
      </div>
      <!-- Origin Block -->
      <div class="col-lg-6">
        <div style="background:linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border:1px solid #334155; border-radius:24px; padding:48px; height:100%; color:#fff; box-shadow:0 10px 30px rgba(15,23,42,0.1)">
          <div style="width:48px; height:48px; background:rgba(56,189,248,0.1); color:#38bdf8; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:24px;">💡</div>
          <h2 style="font-size:28px; font-weight:800; color:#fff; margin-bottom:16px; line-height:1.3;">How the project started</h2>
          <p style="color:#94a3b8; font-size:16px; line-height:1.8; margin-bottom:16px;"> It all started with a practical pain point: we needed a blog that would capture AI traffic (ChatGPT, Perplexity, Google AI Overviews). Existing CMSs either lacked precise control over JSON-LD Schema.org or were too slow to ace Core Web Vitals. </p>
          <p style="color:#94a3b8; font-size:16px; line-height:1.8; margin:0;"> The solution was a stack combining Vue 3, Vite SSG, and GitHub Actions. We packaged the best AI-optimization practices into a static generator. That's how GitHub CMS was born — a tool we originally built for ourselves. </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== PRINCIPLES (CARDS) ===== -->
<section style="padding:80px 0; background:#ffffff; border-top:1px solid #e2e8f0; border-bottom:1px solid #e2e8f0">
  <div class="container">
    <div style="text-align:center; margin-bottom:56px;">
      <h2 style="font-size:36px; font-weight:800; color:#0f172a; margin-bottom:16px; letter-spacing:-0.5px;">Architectural Principles</h2>
      <p style="font-size:18px; color:#64748b; max-width:600px; margin:0 auto;">Four rules that make GitHub CMS sites fast and invulnerable.</p>
    </div>
    <div class="row g-4">
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%; transition:transform 0.2s">
          <div style="font-size:32px; margin-bottom:20px;">🗂️</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Git as a Database</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">No MySQL means no SQL injections. Content is stored in Markdown, and version history in Git. Full control over every byte.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">⚡</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Static Only</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">The site is pre-built. The server simply delivers ready HTML, ensuring server response times under 200ms (TTFB).</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">🤖</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">AI & GEO Ready</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">Automatic generation of complex JSON-LD, Sitemap, and meta tags directly from Frontmatter without third-party plugins.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">🛡️</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Absolute Security</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">The lack of an admin panel and backend eliminates 99% of attack vectors (brute-force, RCE, and plugin exploits).</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== TECH STACK (GRID LAYOUT) ===== -->
<section style="padding:80px 0; background:#f8fafc;">
  <div class="container">
    <div style="text-align:center; margin-bottom:48px;">
      <h2 style="font-size:32px; font-weight:800; color:#0f172a; margin-bottom:16px;">Technology Stack</h2>
      <p style="font-size:16px; color:#64748b; max-width:600px; margin:0 auto;">Every tool in the system solves exactly one task, keeping the architecture fully transparent.</p>
    </div>
    <div class="row g-3 justify-content-center">
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#7c3aed; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">V</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Vue 3 + Vite SSG</div>
            <div style="font-size:13px; color:#64748b;">Static generation</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#0ea5e9; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">M</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Markdown & YAML</div>
            <div style="font-size:13px; color:#64748b;">Content management</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#10b981; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">J</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Schema JSON-LD</div>
            <div style="font-size:13px; color:#64748b;">Microdata for AI</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#1e293b; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">G</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">GitHub Actions</div>
            <div style="font-size:13px; color:#64748b;">CI/CD pipelines</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#f59e0b; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">N</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Nginx</div>
            <div style="font-size:13px; color:#64748b;">Lightning-fast delivery</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== CTA BLOCK ===== -->
<section style="padding:60px 0; background:#ffffff">
  <div class="container">
    <div style="background:linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%); border:1px solid #d8b4fe; border-radius:24px; padding:60px 40px; text-align:center; box-shadow:0 20px 40px rgba(124,58,237,0.05)">
      <h2 style="font-size:32px; font-weight:800; margin-bottom:16px; color:#312e81; letter-spacing:-0.5px;">Ready to build your first fast site?</h2>
      <p style="color:#4f46e5; max-width:600px; margin:0 auto 32px; font-size:18px; line-height:1.6;"> Clone the repository, add your Markdown content, and get a ready-to-go project with perfect SEO in 5 minutes. </p>
      <div style="display:flex; justify-content:center; gap:16px; flex-wrap:wrap;"> <a href="https://github.com/biznesemarket/githubcms" style="display:inline-block; background:#7c3aed; color:#fff; padding:16px 36px; border-radius:12px; text-decoration:none; font-weight:700; font-size:16px; box-shadow:0 10px 15px -3px rgba(124,58,237,0.3)"> Clone GitHub Repo </a> <a href="/blog/deploy-vps-nginx-ssl/" style="display:inline-block; background:#fff; color:#7c3aed; border:1px solid #c4b5fd; padding:16px 36px; border-radius:12px; text-decoration:none; font-weight:700; font-size:16px;"> Read Documentation </a> </div>
    </div>
  </div>
</section>
