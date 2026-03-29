<div align="center">

# 📊 Social Media Analytics Dashboard

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white"/>
</p>

<p>A fully interactive, dark-themed social media analytics dashboard with real-time charts, KPI counters, and platform comparisons — built with vanilla JS and Chart.js.</p>

</div>

---

## 🖥️ Dashboard UI Preview

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│  📊 Analytics      [Overview] [Followers] [Engagement] [Posts] [Platforms]      │
├────────────┬────────────────────────────────────────────────────────────────────┤
│            │  📅 Last 30 Days ▾          [↓ Export]   🔔                        │
│  Overview  │  Social Media Dashboard  ·  Last updated: Mar 29, 2026             │
│  Followers ├──────────┬──────────┬──────────┬──────────┬──────────┬────────────┤
│  Engage    │ 📸 124.5K│🐦 87.3K  │ 👍 213.8K│ 💼 45.2K │📢 2.48M  │ ❤️  6.4%   │
│  Posts     │ Instagram│ Twitter  │ Facebook │ LinkedIn │  Reach   │ Eng. Rate  │
│  Platforms │ ↑ 8.2%   │ ↑ 5.1%  │ ↓ 1.3%  │ ↑ 12.7% │ ↑ 18.5% │ ↑ 2.4%    │
│            ├──────────┴──────────┴──────────┴──────────┴──────────┴────────────┤
│  Vikas     │  Followers Growth                    │  Engagement Breakdown       │
│  Autade    │                                      │                             │
│  Admin     │  220k ▓                              │       ╭───╮                 │
│            │  180k  ▓▓▓                           │    ╭──┤42%├──╮             │
│            │  140k   ▓▓▓▓▓                        │    │  ╰───╯  │             │
│            │  100k    ▓▓▓▓▓▓▓▓▓▓                  │  18%│  Likes │25%          │
│            │   60k     ▓▓▓▓▓▓▓▓▓▓▓▓▓              │    ╰────────╯             │
│            │       Apr May Jun Jul Aug Sep Oct     │    Saves 15% Comments     │
│            ├──────────────────────┬────────────────┴────────────────────────────┤
│            │  Post Performance    │  Engagement Rate Trend                      │
│            │                      │  10% ─ ─ ─ LinkedIn ─ ─ ─ ─ ─ ─ ─ ─ ─    │
│            │  Reels  ████████ 145k│   8%     ╭╮   ╭─╮  ╭─╮  ╭─╮               │
│            │  Stories████████ 130k│   6%  ╭──╯╰───╯ ╰──╯ ╰──╯ ╰── Instagram   │
│            │  Videos ███████  118k│   4% ╭─╯                       Twitter     │
│            │  Carousel██████  98k │   2% ─────────────────────────  Facebook   │
│            │       Impressions    │       W1  W3  W5  W7  W9  W11              │
│            ├──────────────────────┴────────────────────────────────────────────┤
│            │  Platform Comparison  [All Metrics] [Reach] [Engagement]           │
│            │                                                                    │
│            │  Instagram ████████████████████████████████ 980k Reach            │
│            │  Twitter   ████████████████████████         720k Reach            │
│            │  Facebook  █████████████████████████████████████ 1.14M Reach      │
│            │  LinkedIn  █████████████                    340k Reach            │
│            ├──────────────────────────────────────────────────────────────────┤
│            │  Top Performing Posts              │  Audience Age Groups          │
│            │  ─────────────────────────────     │  13-17 ██ 4%                  │
│            │  Behind-the-scenes reel  9.6% ▲   │  18-24 ██████████ 28%         │
│            │  Industry insights post  9.2% ▲   │  25-34 ██████████████ 38%     │
│            │  Thread: 10 growth hacks 8.8% ▲   │  35-44 ██████ 18%             │
│            │  Product carousel drop   8.5% ▲   │  45-54 ███ 8%                 │
│            │  Facebook Live Q&A       7.9% ─   │  55+   ██ 4%                  │
│            ├──────────────────────────────────────────────────────────────────┤
│            │  Best Posting Times Heatmap                                        │
│            │        6am  8am 10am 12pm  2pm  4pm  6pm  8pm 10pm 12am           │
│            │  Mon  [ ░ ][ ▒ ][ ▓ ][ █ ][ █ ][ ▓ ][ █ ][ █ ][ ▒ ][ ░ ]        │
│            │  Tue  [ ░ ][ ▒ ][ █ ][ ██][ █ ][ ▓ ][ █ ][ █ ][ ▒ ][ ░ ]        │
│            │  Wed  [ ░ ][ ▒ ][ █ ][ ██][ █ ][ █ ][ █ ][ █ ][ ▓ ][ ░ ]        │
│            │  Thu  [ ░ ][ ▒ ][ █ ][ ██][ █ ][ █ ][ ██][ █ ][ ▓ ][ ░ ]        │
│            │  Fri  [ ▒ ][ ▓ ][ █ ][ ██][ ██][ █ ][ ██][ █ ][ █ ][ ▒ ]        │
│            │  Sat  [ ▒ ][ ▓ ][ █ ][ █ ][ █ ][ █ ][ █ ][ █ ][ █ ][ ▒ ]        │
│            │  Sun  [ ▒ ][ ▓ ][ █ ][ █ ][ ▓ ][ █ ][ █ ][ █ ][ █ ][ ▒ ]        │
│            │                             Low ░▒▓█ High                          │
└────────────┴──────────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

| Section | Description |
|---|---|
| **KPI Cards** | Animated counters for Instagram, Twitter, Facebook, LinkedIn followers, total reach & engagement rate |
| **Followers Growth** | 12-month multi-platform line/bar chart with toggle |
| **Engagement Breakdown** | Donut chart split by Likes, Comments, Shares, Saves |
| **Post Performance** | Grouped bar chart — Impressions vs Engagements by post type |
| **Engagement Rate Trend** | Weekly % trend lines across all 4 platforms |
| **Platform Comparison** | Switchable view — All Metrics / Reach / Engagement |
| **Top Posts Table** | Ranked posts with platform badges, metrics & sparkline charts |
| **Audience Demographics** | Age group horizontal bar chart |
| **Best Posting Times** | 7×10 color heatmap with tooltips showing optimal hours |

---

## 🗂️ File Structure

```
Resume/
├── dashboard.html     ← Dashboard layout & structure
├── dashboard.css      ← Dark theme styling, animations, responsive grid
├── dashboard.js       ← Chart.js charts, KPI counters, heatmap logic
├── index.html         ← Personal resume page
├── style.css          ← Resume styles
└── script.js          ← Resume scripts
```

---

## 🚀 Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — CSS Grid, custom properties, animations
- **JavaScript (ES6+)** — Vanilla JS, no frameworks
- **[Chart.js v4](https://www.chartjs.org/)** — All interactive charts
- **[Font Awesome 6](https://fontawesome.com/)** — Icons
- **[Google Fonts — Inter](https://fonts.google.com/specimen/Inter)** — Typography

---

## 📂 Pages

| Page | File | Description |
|---|---|---|
| Resume | `index.html` | Personal portfolio & resume |
| Dashboard | `dashboard.html` | Social media analytics dashboard |

---

<div align="center">
  <sub>Built by <strong>Vikas Autade</strong></sub>
</div>
