# jQuery Mobile Practical — WAD LP2

A multi-page mobile website built using **jQuery Mobile**, demonstrating mobile-first UI patterns for a college website.

---

## 📁 Structure

```
jquery/
└── index.html      # Multi-page jQuery Mobile site
```

---

## 📋 Practical Description

A fully functional jQuery Mobile multi-page website for **PICT (Pune Institute of Computer Technology)** featuring:

- **Home Page** — College overview with a navigation bar
- **About Page** — College description with collapsible sections (Vision & Mission)
- **Courses Page** — Expandable list of Engineering courses using jQuery Mobile listview
- **Contact Page** — Contact information section
- **Navigation Bar** — Consistent tab-style navigation across all pages with slide transitions

### Key jQuery Mobile Features Used
| Feature | Description |
|---|---|
| `data-role="page"` | Defines individual pages within a single HTML file |
| `data-role="navbar"` | Mobile-style navigation tabs |
| `data-role="header"` / `data-role="footer"` | Page header and footer |
| `data-role="content"` | Main content area |
| `data-role="collapsible"` | Accordion-style expandable sections |
| `data-role="listview"` | Mobile-styled list items |
| `data-transition="slide"` | Page transition animation |

---

## 🚀 How to Run

Simply open `index.html` in any browser — no server required!

```bash
# Open directly in browser
xdg-open jquery/index.html
```

> **Note:** Requires an internet connection for jQuery Mobile CDN resources.

---

## 🔧 Technologies
- HTML5
- [jQuery 1.11.1](https://jquery.com/)
- [jQuery Mobile 1.4.5](https://jquerymobile.com/)
- CDN-hosted CSS and JS
