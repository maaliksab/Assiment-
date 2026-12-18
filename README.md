# Smart Student Hub — Learning Better. Grow Smarter.

An educational knowledge platform + personal portfolio, built as a complete eight-page
responsive site with a PostgreSQL-backed resource library and contact form.

---

## 1. Pages

| Route                | Page              | Notes                                                        |
| -------------------- | ----------------- | ------------------------------------------------------------ |
| `/`                  | Home              | Hero, 6 categories, 3 featured articles, why-us ledger, about preview, CTA |
| `/about`             | About Me          | Profile placeholder, mission, vision, interests, goals        |
| `/learning-hub`      | Learning Hub      | 24 resources from PostgreSQL, sticky filters, search, outlines |
| `/blog`              | Blog              | Featured article, 10 posts, category chips, sidebar, full-text search |
| `/blog/[slug]`       | Article           | Full article body, key takeaway, related articles, prev/next  |
| `/skills`            | My Skills         | 5 skill cards with levels + 6-piece portfolio gallery         |
| `/faqs`              | FAQs              | Interactive accordion (6 questions)                           |
| `/contact`           | Contact Us        | Validated form posting to `/api/contact`                      |
| `/privacy`           | Privacy Policy    | 7 sections with sticky contents rail                         |

API routes:

- `POST /api/contact` — validates and inserts into `submissions`, returns field errors or `400`.
- `GET /api/resources?category=&q=` — JSON view of the `resources` table.
- `GET /api/health` — platform health check.

---

## 2. Project file structure

```
public/images/            hero, about, hub, skills + 3 article plates
src/
  app/
    layout.tsx            root layout: theme bootstrap, fonts, header, footer, back-to-top
    globals.css           design tokens, dark theme, component utilities
    page.tsx              Home
    about/  blog/  blog/[slug]/  learning-hub/  skills/  faqs/  contact/  privacy/
    api/contact/  api/resources/  api/health/
  components/
    Header.tsx            sticky nav, active indicator, hamburger, theme toggle, search
    SearchOverlay.tsx     global search across articles, categories and resources
    Footer.tsx            four-column footer
    Section.tsx           catalogue section: hairline rule + numbered label + index rail
    PageHero.tsx          shared inner-page header
    Reveal.tsx            framer-motion entrance (respects prefers-reduced-motion)
    CTA.tsx  Logo.tsx  ArticleCard.tsx  ResourceCard.tsx  Accordion.tsx
    ContactForm.tsx  BackToTop.tsx
  lib/
    site.ts               categories, why-us, FAQs, skills, portfolio, nav
    resources.ts          24 Learning Hub resources (seed data)
    articles.ts           10 full articles with bodies
    outlines.ts           per-resource outlines
  db/
    schema.ts             resources + submissions tables (Drizzle)
    queries.ts            idempotent seeding + filtered reads
    index.ts              pg Pool
wordpress/                PHP examples and WordPress delivery notes
```

---

## 3. Installation

```bash
npm install
# .env must contain: DATABASE_URL=postgresql://user:pass@host:5432/db
npx drizzle-kit push      # creates resources + submissions
npm run dev               # http://localhost:3000
```

The `resources` table is seeded automatically on first read, so `drizzle-kit push` alone is
enough — no separate seed script.

Production:

```bash
npm run build
npm run start
```

---

## 4. Testing

1. **Home** — hero renders, six category cards link to `/learning-hub?category=…`, three
   article cards link to real articles.
2. **Sticky header** — scroll: the shadow appears past 10px; the active page shows a teal
   underline; the hamburger appears under 1024px and closes on navigation.
3. **Search** — press `/` or `Cmd/Ctrl+K`: overlay opens, filters live, `Esc` closes,
   `Enter` opens the first hit, and an empty state appears for nonsense queries.
4. **Dark mode** — toggle in the header; the preference persists in `localStorage` under
   `ssh-theme` and is applied before first paint (no flash).
5. **Learning Hub** — category chips and counts update the URL; search combines with the
   active category; “View outline” expands a three-point outline with related reading; the
   empty state offers a reset.
6. **Blog** — category chips, sidebar search reading full article text, featured + grid,
   and `/blog/<slug>` for every one of the ten articles with working prev/next.
7. **Contact** — submit empty: inline field errors, focus moves to the first invalid field.
   Submit valid: `201` from `/api/contact`, a real confirmation with the stored reference
   number. Stop PostgreSQL to confirm the failure state shows instead of a fake success.
8. **FAQ** — accordion opens one panel at a time, `aria-expanded` / `aria-controls` update.
9. **Responsive** — check 1440 / 1024 / 768 / 390 / 320 px: no horizontal overflow, no
   clipped type, touch targets ≥ 40px.
10. **Motion** — with `prefers-reduced-motion: reduce`, entrance and scroll animation are
    effectively disabled.

---

## 5. Colour, type and layout system

- Primary Navy `#123B68` · Secondary Blue `#2878C8` · Accent Teal `#20B8A5`
- Background `#F5F8FC` · Card `#FFFFFF` · Text `#182230` · Muted `#667085` · Border `#E7EDF5`
- Dark theme: surface `#0E1726`, card `#121F33`, text `#E8EEF7`, border `#1E2C44`
- Headings/body/buttons: **Poppins** 700 / 400 / 500. Display counterpoint: **Instrument
  Serif italic** for hero emphasis, decks and pull quotes.
- Scale is a 1.333 perfect fourth; micro-labels are uppercase at `0.7rem` with `0.18em`
  tracking; numerals are tabular.

Layout signature: every section opens with a hairline rule, a teal section numeral and a
tracked label rotated down a left-hand **index rail**, so content sits in an offset measure
rather than a centred box.

---

## 6. WordPress.org + Astra Free + Elementor Free

### What maps cleanly to Elementor Free (no Pro needed)

| React section                                | Elementor equivalent                                     |
| -------------------------------------------- | -------------------------------------------------------- |
| `PageHero`                                   | Container → Heading + Text Editor + Image                |
| `Section` (rule + numeral + label)           | Container with a top border + a small Heading in cyan     |
| Category grid (hairline cells)               | Container grid of Containers with border + icon + heading |
| Article cards                                 | Posts widget (free) or Containers                        |
| `Accordion`                                  | Toggle widget (free)                                     |
| Contact form                                  | **Forminator Free** (see below)                          |
| Header / Footer                              | **Astra** customizer or Elementor Header & Footer builder |

Use Astra's built-in header/footer for the shell; build each page body in Elementor with
Containers (flexbox/grid enabled in Elementor → Settings). Nothing here requires Elementor
Pro: no Theme Builder loop, no Forms widget, no Popups.

### What requires custom development

1. **Learning Hub filtering + search** — Elementor has no equivalent. Ship it as a custom
   shortcode (below) or a small plugin block; do not paste PHP into an Elementor HTML widget.
2. **Article detail layout** — use a single **Post** template from the theme, not Elementor,
   so WordPress Posts stay the source of truth for articles.
3. **Resource outlines / accordion in the hub** — custom shortcode.
4. **Theme toggle + back-to-top** — Astra has back-to-top in its customizer; the dark-mode
   toggle is custom JS (below).
5. **`/api/*` endpoints** — replaced by WordPress AJAX / REST handlers (below).

### Recommended plugin set (all free)

- **Astra Free** — theme, header/footer.
- **Elementor Free** — page building.
- **Forminator Free** — contact form (mirrors the validation in `ContactForm.tsx`:
  name ≥ 2 chars, valid email, subject ≥ 3, message ≥ 10, honeypot on).
- **Drizzle/PostgreSQL** → replaced by WordPress core `wp_posts` + a custom table or CPT.

### Custom post types

```php
// Register "Learning Resource" as a CPT so editors manage the 24 cards in wp-admin.
add_action('init', function () {
    register_post_type('ssh_resource', [
        'labels'       => ['name' => 'Learning Resources', 'singular_name' => 'Resource'],
        'public'       => false,
        'show_ui'      => true,
        'show_in_rest' => true,
        'menu_icon'    => 'dashicons-welcome-learn-more',
        'supports'     => ['title', 'editor', 'excerpt'],
    ]);

    register_taxonomy('ssh_topic', 'ssh_resource', [
        'labels'            => ['name' => 'Learning Categories'],
        'public'            => true,
        'hierarchical'      => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,
    ]);
});
```

### Shortcodes

```php
// [ssh_recent_posts count="3" category="education"]
// [ssh_learning_categories columns="3"]
// [ssh_resource_grid category="digital" limit="8"]
// [ssh_faq]
```

Implementations live in `wordpress/shortcodes.php`. They are enqueued from
`wordpress/functions.php`, which belongs in your child theme's `functions.php` — **never**
inside an Elementor HTML widget.

### AJAX handlers replacing the Next.js API routes

```php
add_action('wp_ajax_ssh_contact', 'ssh_contact_submit');
add_action('wp_ajax_nopriv_ssh_contact', 'ssh_contact_submit');
// Validate server-side with the same rules, sanitise with sanitize_text_field(),
// verify the Forminator or WP nonce, then wp_mail() + store in a custom table.
```

---

## 7. What still needs backend integration

| Feature in this demo                | WordPress replacement                                  |
| ----------------------------------- | ------------------------------------------------------ |
| `submissions` table                 | Forminator entries + `wp_mail()` notification          |
| `resources` table (auto-seeded)     | `ssh_resource` CPT + `ssh_topic` taxonomy              |
| `GET /api/resources`                | `wp_ajax` or WP REST route reading `WP_Query`          |
| Global search overlay               | Custom shortcode + `WP_Query` `s` parameter            |
| Dark mode persistence               | `localStorage` (already client-side) + Astra palette   |
| Article body                        | WordPress **Posts** with the classic/Gutenberg editor  |
| Footer social icons                 | Astra footer widgets or Elementor container            |

---

## 8. Accessibility & quality notes

- Semantic landmarks, skip link, `aria-current` on the active nav item, labelled form
  controls with `aria-invalid` and `aria-describedby` on errors.
- Every icon-only control has an `aria-label`; decorative art is `aria-hidden`.
- Visible focus rings (2px teal) on all interactive elements.
- Colour contrast: `#182230` on `#F5F8FC` ≈ 15:1; `#FFFFFF` on `#123B68` ≈ 12:1;
  `#20B8A5` is used for accents and rules, never for small body text on light backgrounds.
- Motion honours `prefers-reduced-motion`.
