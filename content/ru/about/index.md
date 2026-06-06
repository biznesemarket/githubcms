---
title: "О проекте — GitHub CMS Free"
description: "Открытая платформа для создания статических сайтов на Markdown и Vue 3. Узнайте нашу миссию, принципы и почему мы отказались от баз данных."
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
    <h1 style="font-size:48px; font-weight:800; line-height:1.15; margin-bottom:24px; letter-spacing:-1px;"> Мы делаем веб <span style="color:#a855f7">предсказуемым</span> </h1>
    <p style="font-size:18px; max-width:680px; margin:0 auto; color:#cbd5e1; line-height:1.7; font-weight:400;"> GitHub CMS Free — это манифест против перегруженных платформ. Мы доказываем, что для быстрого и SEO-оптимизированного сайта не нужны тяжёлые админки, базы данных и постоянная борьба с уязвимостями. </p>
  </div>
</section>

<!-- ===== MISSION & ORIGIN (СЕТКА ВМЕСТО КАРТИНКИ) ===== -->
<section style="padding:80px 0; background:#f8fafc">
  <div class="container">
    <div class="row g-4"> 
      <!-- Блок Миссии -->
      <div class="col-lg-6">
        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:24px; padding:48px; height:100%; box-shadow:0 10px 30px rgba(15,23,42,0.03)">
          <div style="width:48px; height:48px; background:rgba(124,58,237,0.1); color:#7c3aed; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:24px;">🎯</div>
          <h2 style="font-size:28px; font-weight:800; color:#0f172a; margin-bottom:16px; line-height:1.3;">Наша миссия: вернуть контроль владельцам сайтов</h2>
          <p style="color:#475569; font-size:16px; line-height:1.8; margin-bottom:16px;"> Современный веб стал слишком сложным. Владельцы бизнеса и разработчики вынуждены оплачивать подписки на конструкторы, настраивать кэширование, обновлять плагины и переживать за безопасность SQL-баз. </p>
          <p style="color:#475569; font-size:16px; line-height:1.8; margin:0;"> Мы возвращаем процесс к истокам. Вы пишете текст в Markdown, коммитите его в Git, а система сама собирает из этого молниеносный HTML-сайт с идеальным техническим SEO. Никакой магии — только чистая инженерия. </p>
        </div>
      </div>
      <!-- Блок Истории -->
      <div class="col-lg-6">
        <div style="background:linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border:1px solid #334155; border-radius:24px; padding:48px; height:100%; color:#fff; box-shadow:0 10px 30px rgba(15,23,42,0.1)">
          <div style="width:48px; height:48px; background:rgba(56,189,248,0.1); color:#38bdf8; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:24px;">💡</div>
          <h2 style="font-size:28px; font-weight:800; color:#fff; margin-bottom:16px; line-height:1.3;">Как появился проект</h2>
          <p style="color:#94a3b8; font-size:16px; line-height:1.8; margin-bottom:16px;"> Всё началось с практической боли: нам нужен был блог, который будет собирать AI-трафик (ChatGPT, Perplexity). Существующие CMS либо не давали нужного контроля над JSON-LD Schema.org, либо работали слишком медленно для высоких оценок Core Web Vitals. </p>
          <p style="color:#94a3b8; font-size:16px; line-height:1.8; margin:0;"> Решением стала связка Vue 3, Vite SSG и GitHub Actions. Мы упаковали лучшие практики AI-оптимизации в статический генератор. Так появился GitHub CMS — инструмент, который мы изначально сделали для себя. </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== PRINCIPLES (КАРТОЧКИ) ===== -->
<section style="padding:80px 0; background:#ffffff; border-top:1px solid #e2e8f0; border-bottom:1px solid #e2e8f0">
  <div class="container">
    <div style="text-align:center; margin-bottom:56px;">
      <h2 style="font-size:36px; font-weight:800; color:#0f172a; margin-bottom:16px; letter-spacing:-0.5px;">Архитектурные принципы</h2>
      <p style="font-size:18px; color:#64748b; max-width:600px; margin:0 auto;">Четыре правила, которые делают сайты на GitHub CMS неуязвимыми и быстрыми.</p>
    </div>
    <div class="row g-4">
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%; transition:transform 0.2s">
          <div style="font-size:32px; margin-bottom:20px;">🗂️</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Git как база данных</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">Нет MySQL — нет SQL-инъекций. Контент хранится в Markdown, история версий в Git. Полный контроль над каждым байтом.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">⚡</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Только статика</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">Сайт собирается заранее. Сервер просто отдаёт готовый HTML, обеспечивая загрузку быстрее 200 мс (TTFB).</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">🤖</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">AI & GEO Ready</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">Автоматическая генерация сложного JSON-LD, Sitemap и мета-тегов прямо из Frontmatter без сторонних плагинов.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div style="padding:32px 24px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:20px; height:100%;">
          <div style="font-size:32px; margin-bottom:20px;">🛡️</div>
          <h3 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:12px;">Абсолютная защита</h3>
          <p style="font-size:15px; color:#475569; line-height:1.6; margin:0;">Отсутствие админ-панели и бэкенда исключает 99% векторов атак (брутфорс, RCE, эксплуатация плагинов).</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== TECH STACK (ПЛИТОЧНАЯ СЕТКА) ===== -->
<section style="padding:80px 0; background:#f8fafc;">
  <div class="container">
    <div style="text-align:center; margin-bottom:48px;">
      <h2 style="font-size:32px; font-weight:800; color:#0f172a; margin-bottom:16px;">Технологический стек</h2>
      <p style="font-size:16px; color:#64748b; max-width:600px; margin:0 auto;">Каждый инструмент в системе решает строго одну задачу, делая архитектуру прозрачной.</p>
    </div>
    <div class="row g-3 justify-content-center">
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#7c3aed; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">V</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Vue 3 + Vite SSG</div>
            <div style="font-size:13px; color:#64748b;">Генерация статики</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#0ea5e9; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">M</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Markdown & YAML</div>
            <div style="font-size:13px; color:#64748b;">Управление контентом</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#10b981; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">J</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Schema JSON-LD</div>
            <div style="font-size:13px; color:#64748b;">Микроразметка для AI</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#1e293b; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">G</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">GitHub Actions</div>
            <div style="font-size:13px; color:#64748b;">CI/CD пайплайны</div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-sm-6">
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 6px rgba(0,0,0,0.02)">
          <div style="width:40px; height:40px; background:#f59e0b; color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px;">N</div>
          <div>
            <div style="font-weight:700; color:#0f172a; font-size:15px;">Nginx</div>
            <div style="font-size:13px; color:#64748b;">Молниеносная выдача</div>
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
      <h2 style="font-size:32px; font-weight:800; margin-bottom:16px; color:#312e81; letter-spacing:-0.5px;">Готовы собрать свой первый быстрый сайт?</h2>
      <p style="color:#4f46e5; max-width:600px; margin:0 auto 32px; font-size:18px; line-height:1.6;"> Скопируйте репозиторий, добавьте свой Markdown-контент и получите готовый проект с идеальным SEO за 5 минут. </p>
      <div style="display:flex; justify-content:center; gap:16px; flex-wrap:wrap;"> <a href="https://github.com/biznesemarket/githubcms" style="display:inline-block; background:#7c3aed; color:#fff; padding:16px 36px; border-radius:12px; text-decoration:none; font-weight:700; font-size:16px; box-shadow:0 10px 15px -3px rgba(124,58,237,0.3)"> Клонировать GitHub Repo </a> <a href="/blog/deploy-vps-nginx-ssl/" style="display:inline-block; background:#fff; color:#7c3aed; border:1px solid #c4b5fd; padding:16px 36px; border-radius:12px; text-decoration:none; font-weight:700; font-size:16px;"> Читать документацию </a> </div>
    </div>
  </div>
</section>
