/* Noty Website i18n · 6 Languages (EN, ES, ID, FR, PT, AR RTL)
 * Zero em-dashes, clean consumer-friendly copy, automatic RTL + Cairo font support.
 */
(function () {
  "use strict";

  const SUPPORTED = [
    { code: "en", short: "EN", label: "English", dir: "ltr" },
    { code: "es", short: "ES", label: "Español", dir: "ltr" },
    { code: "id", short: "ID", label: "Bahasa Indonesia", dir: "ltr" },
    { code: "fr", short: "FR", label: "Français", dir: "ltr" },
    { code: "pt", short: "PT", label: "Português", dir: "ltr" },
    { code: "ar", short: "AR", label: "العربية", dir: "rtl" },
  ];

  const MESSAGES = {
    en: {
      // Shared Nav & Footer
      nav_features: "Features",
      nav_how: "How it works",
      nav_ai: "On-Device AI",
      nav_changelog: "Changelog",
      nav_support: "Support",
      nav_privacy: "Privacy Policy",
      nav_add_chrome: "Add to Chrome",
      nav_menu: "Menu",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      // Home Hero
      hero_title_1: "Notes & links beside your tabs.",
      hero_title_2: "Stay in flow. Stay private.",
      hero_sub:
        "A fast, offline Side Panel workspace for Chrome. Save pages in one click, check off tasks, organize with color folders, and ask your notes privately.",
      hero_cta_primary: "Add to Chrome · Free",
      hero_cta_secondary: "What's new in v3.0",
      hero_clip_kicker: "1-Click Clip",
      hero_clip_title: "Saved selection as note",
      hero_clip_sub: "Source: developer.mozilla.org",
      hero_progress_title: "Launch Checklist",
      hero_progress_done: "completed",
      hero_folders_sub: "Auto-sorted & color-coded",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "100% On-Device AI",
      hero_ai_sub: "No API key · Zero cloud",
      hero_article_h: "CSS Layout & Grid Reference",
      hero_article_p1: "Modern interfaces use ",
      hero_article_hl: "CSS container queries and logical properties",
      hero_article_p2: " to stay crisp at any width.",
      hero_clip_hint: "Highlight text & clip with source link",
      hero_clip_btn: "Save Quote",
      hero_clip_saved: "Clipped!",

      // Interactive Preview UI
      demo_ask: "Ask",
      demo_all: "All",
      demo_notes: "Notes",
      demo_links: "Links",
      demo_search: "Search notes & links...",
      demo_items_count: "items",
      demo_this_site: "This site (1)",
      demo_all_folders: "All Folders",
      demo_note1_title: "Product Launch Checklist",
      demo_task_1: "Finalize Chrome store icons",
      demo_task_2: "Test Arabic RTL layout",
      demo_task_3: "Publish Noty v3.0.0",
      demo_tasks_unit: "tasks",
      demo_link1_title: "MDN JavaScript Guide",
      demo_note2_title: "Design System Notes",
      demo_note3_title: "Saved Quote · CSS Layout",
      demo_save_page: "Save Page",
      demo_saved_page: "Page Saved",
      demo_new_note: "New Note",
      demo_ask_title: "Ask My Notes",
      demo_ask_q1: "Open tasks?",
      demo_ask_q2: "Saved links?",
      demo_ask_a1:
        "You have 1 open task left in your checklist: Publish Noty v3.0.0.",
      demo_ask_a1_all:
        "All tasks in Product Launch Checklist are complete (3/3).",
      demo_ask_a2:
        "You saved MDN JavaScript Guide from developer.mozilla.org under Docs.",
      demo_theme_tip: "Toggle Light / Matte Dark",
      folder_work: "Work",
      folder_docs: "Docs",
      folder_study: "Study",
      folder_tools: "Tools",

      // Bento Section
      bento_h1: "Everything you need, ",
      bento_h2: "right where you browse.",
      bento_p:
        "No extra tabs, no account walls. Capture links, notes, and tasks without breaking focus.",
      bento_1_h: "1-Click Page Capture & Site Filter",
      bento_1_p:
        "Bookmark any tab instantly, pull real website favicons automatically, and filter saved notes for the site you are viewing right now.",
      bento_1_saved: "Saved",
      bento_1_quote: "Right-click quote -> Save Selection as Note",
      bento_1_source: "Source",
      bento_1_site_pill: "This site (3)",
      bento_1_site_hint: "Instant context for active tab",
      bento_2_h: "Visual Notes & Checklists",
      bento_2_p:
        "Type - [ ] for live tasks, add color accents, and track progress right from the home feed.",
      bento_2_task1: "Review research links",
      bento_2_task2: "Ship final presentation",
      bento_2_task3: "Export Markdown backup",
      bento_3_h: "Color Folders & #Tags",
      bento_3_p:
        "Auto-sort links into Reading, Videos, Tools, and Reference, or build custom folders in seconds.",

      // How It Works
      how_h: "How it works",
      how_p: "Zero setup. Works the second you click install.",
      how_tab_sp: "Side Panel",
      how_tab_pop: "Classic Popup",
      how_sp_1_h: "Open beside any webpage",
      how_sp_1_p:
        "Click the Noty icon to dock cleanly in Chrome's Side Panel and keep your notes visible as you switch tabs.",
      how_sp_2_h: "Save tabs, clip quotes & check off tasks",
      how_sp_2_p:
        "Bookmark the active page in one click, right-click highlighted text to save it with its source link, or jot a checklist.",
      how_sp_3_h: "Search or ask your notes privately",
      how_sp_3_p:
        "Filter by folder, #tag, or current website, or open Ask My Notes to query your saved workspace offline.",
      how_pop_1_h: "Instant compact toolbar popup",
      how_pop_1_p:
        "Switch to Classic Popup anytime in Settings when you prefer a quick 400x600 overlay that closes when you click away.",
      how_pop_2_h: "Same fast capture & rich checklists",
      how_pop_2_p:
        "Every shortcut, folder color, checklist progress bar, and right-click clip works identically across both modes.",
      how_pop_3_h: "Switch modes in one tap",
      how_pop_3_p:
        "Jump between Side Panel and Classic Popup whenever your workflow changes without losing your place.",
      shortcuts_label: "Fast keyboard shortcuts built in",
      shortcut_open: "Open Noty",
      shortcut_save: "Save tab",
      shortcut_note: "New note",
      shortcut_search: "Search",

      // On-Device AI Spotlight
      ai_kicker: "Chrome Built-in AI",
      ai_h1: "Ask your notes.",
      ai_h2: "Zero cloud. Zero keys.",
      ai_p:
        "Powered directly by Chrome's built-in Gemini Nano model. Summarize notes, proofread drafts, convert text into checklists, or chat across your workspace completely locally.",
      ai_li_1: "100% free inside supported desktop Chrome",
      ai_li_2: "Your notes never leave your computer",
      ai_li_3: "Clickable source pills jump right to the note",
      ai_tab_1: "Open tasks",
      ai_tab_2: "Summarize note",
      ai_tab_3: "Recent links",
      ai_q_1: "List my open checklist tasks",
      ai_a_1:
        "You have 1 open task left in your launch checklist:\n• Publish Noty v3.0.0 to Chrome Web Store",
      ai_s_1: "Product Launch Checklist",
      ai_q_2: "Summarize my Design System Notes",
      ai_a_2:
        "Key points: solid cobalt accent (#2454FF), Matte Neutral Charcoal dark theme, bundled Plus Jakarta Sans + Cairo fonts, and crisp 24px icons.",
      ai_s_2: "Design System Notes",
      ai_q_3: "What links did I save recently?",
      ai_a_3:
        "You recently saved MDN JavaScript Guide (developer.mozilla.org) in Docs and Noty Extension Repository (github.com) in Tools.",
      ai_s_3: "MDN JavaScript Guide",
      ai_input_placeholder: "Ask your notes...",

      // 6-Language Compact Feature Grid
      grid_h_pre: "Built for focus, in ",
      grid_h_post: " languages.",
      grid_p:
        "English, Español, Bahasa Indonesia, Français, Português & العربية (full RTL).",
      feat_1_h: "Side Panel & Popup",
      feat_1_p:
        "Keep notes open while browsing, or toggle Classic Popup whenever you prefer.",
      feat_2_h: "Zero Sign-Up & Private",
      feat_2_p:
        "No accounts, no trackers, no third-party servers. Everything stays in Chrome.",
      feat_3_h: "100% Offline Ready",
      feat_3_p:
        "Fonts, icons, notes, and checklists load instantly even without internet.",
      feat_4_h: "JSON & Markdown Export",
      feat_4_p:
        "Your notes are never locked in. Download clean .md or full JSON backups anytime.",
      feat_5_h: "Import Chrome Bookmarks",
      feat_5_p:
        "Bring your existing HTML bookmarks file in and auto-sort them into folders.",
      feat_6_h: "Clean Light & Matte Dark",
      feat_6_p:
        "Crisp white light mode and true neutral charcoal dark mode with zero flash.",

      // FAQ
      faq_h1: "Questions, ",
      faq_h2: "answered.",
      faq_1_q: "Is Noty completely free?",
      faq_1_a:
        "Yes. Noty is 100% free with no subscriptions, no paywalls, and no account sign-up required.",
      faq_2_q: "Where are my notes and links stored?",
      faq_2_a:
        "All notes, saved links, custom folders, and settings stay locally in Chrome on your device via chrome.storage.local. You can export everything as JSON or Markdown anytime.",
      faq_3_q: "How does Chrome's built-in On-Device AI work?",
      faq_3_a:
        "Noty connects directly to Chrome's native local LanguageModel (Gemini Nano) when available on desktop Chrome. Your notes are processed locally on your machine with no API keys and zero cloud requests.",
      faq_4_q: "Can I switch back to the classic Popup window?",
      faq_4_a:
        "Yes. Open Settings inside Noty and toggle between Side Panel and Classic Popup in a single click.",

      // Final CTA
      cta_h: "Your browser, finally organized.",
      cta_p: "Free forever. No sign-up required. Ready in 2 seconds.",
      cta_privacy: "Read Privacy Policy",

      // Privacy Page
      priv_kicker: "Privacy Policy",
      priv_h: "Private by design. Local by default.",
      priv_sub:
        "Noty is built local-first. Your notes, checklists, folders, and saved links belong strictly to you and stay inside your Chrome browser.",
      priv_updated: "Last updated: November 2026 · Applies to Noty v3.0.0 and later",
      priv_hl_1_t: "Zero Tracking",
      priv_hl_1_p: "No analytics, telemetry, ads, or third-party trackers.",
      priv_hl_2_t: "Local Storage",
      priv_hl_2_p: "Saved strictly on your device in Chrome storage.",
      priv_hl_3_t: "On-Device AI",
      priv_hl_3_p: "Runs locally via Chrome Gemini Nano. Zero cloud calls.",
      priv_hl_4_t: "Zero Accounts",
      priv_hl_4_p: "No sign-up, login, or external Noty servers exist.",
      priv_s1_h: "1. What Data Noty Stores",
      priv_s1_p:
        "Noty only stores the content you explicitly create or save inside the extension:",
      priv_s1_l1: "Notes, checklists, titles, color accents, and #tags you write.",
      priv_s1_l2: "Webpage URLs, titles, and tab favicons for pages you choose to bookmark or clip.",
      priv_s1_l3: "Custom folders you create and interface preferences (theme, language, Side Panel or Popup mode).",
      priv_s1_p2:
        "All of this data is stored locally on your device using Chrome's storage API (chrome.storage.local). Noty does not operate remote databases and never uploads your notes or links to our servers.",
      priv_s2_h: "2. Chrome Built-in On-Device AI",
      priv_s2_p:
        "Optional features like Ask My Notes and AI Assist (Summarize, Proofread, Make Checklist) use Chrome's built-in local LanguageModel API (Gemini Nano). All AI processing runs locally on your own hardware inside Chrome. No API keys are needed and your note content is never sent to external AI servers.",
      priv_s3_h: "3. Website Favicons",
      priv_s3_p:
        "When you save a webpage, Noty captures the active tab's favicon directly from Chrome whenever available. If a saved link does not have a cached icon, Noty may fetch the website's public favicon from DuckDuckGo's icon endpoint, Google's favicon service, or the saved website's own /favicon.ico. Only the saved link's domain is requested; no note text or browsing history is ever transmitted.",
      priv_s4_h: "4. Permissions Explained",
      priv_s4_p: "Noty requests only the minimum Chrome permissions needed for its features:",
      perm_storage: "Stores your notes, saved links, folders, and settings locally in Chrome.",
      perm_sidepanel: "Opens Noty neatly in Chrome's Side Panel beside your tabs.",
      perm_activetab: "Reads only the current tab's URL, title, and icon when you explicitly save a page or check items for the active site.",
      perm_context: "Adds right-click shortcuts to save a page, link, or highlighted quote to Noty.",
      perm_notif: "Shows brief save confirmation notifications when using keyboard shortcuts or context menus.",
      perm_tabs: "Requested only if you opt into automatic active-site context refresh across tab switches.",
      perm_opt_badge: "Optional",
      priv_s5_h: "5. Your Control & Data Portability",
      priv_s5_l1: "Export all notes and links anytime as clean Markdown (.md) or full JSON backups.",
      priv_s5_l2: "Delete individual items, clear all data from Settings, or uninstall Noty to remove local storage immediately.",
      priv_s6_h: "6. Contact",
      priv_s6_p:
        "Questions about this Privacy Policy? Reach out directly by email or open an issue on GitHub:",

      // Changelog Page
      cl_kicker: "Release Notes",
      cl_h: "What's new in Noty.",
      cl_sub:
        "Every update focused on speed, calm visual craft, and local-first privacy.",
      cl_v3_date: "November 2026 · Latest",
      cl_v3_h: "Noty 3.0 · Side Panel Workspace & On-Device AI",
      cl_v3_lead:
        "A ground-up redesign built for Chrome's Side Panel, interactive checklists, custom folders, 6 languages, and 100% local Gemini Nano AI.",
      cl_v3_g1: "Workspace & Navigation",
      cl_v3_g1_1: "Side Panel default mode with 1-click toggle back to Classic Popup.",
      cl_v3_g1_2: "Container-responsive layout that expands into a crisp 2-column grid on wide Side Panels.",
      cl_v3_g1_3: "Interactive checklist progress bars right on home feed cards.",
      cl_v3_g1_4: "Smart zero-permission website favicon capture for saved links.",
      cl_v3_g2: "Chrome Built-in On-Device AI",
      cl_v3_g2_1: "Ask My Notes multi-turn workspace chat powered locally by Chrome's Gemini Nano.",
      cl_v3_g2_2: "AI Assist in the editor: Summarize, Proofread, and Convert to Checklist.",
      cl_v3_g2_3: "Clickable source pills jump straight to the matching note or link.",
      cl_v3_g3: "Crafted Tactile Design",
      cl_v3_g3_1: "Crisp Light mode & true Matte Neutral Charcoal Dark mode with zero white flash.",
      cl_v3_g3_2: "Bundled offline Plus Jakarta Sans + Cairo (Arabic RTL) fonts and custom 24px icons.",
      cl_v3_g3_3: "Custom color folders, neutral dot-tag pills, and smooth 60fps micro-animations.",
      cl_v3_g4: "Languages & Portability",
      cl_v3_g4_1: "Full localization in English, Español, Bahasa Indonesia, Français, Português, and العربية (RTL).",
      cl_v3_g4_2: "Clean Markdown & JSON export plus HTML Chrome Bookmarks import.",
      cl_v2_date: "June 2025",
      cl_v2_h: "Noty 2.3 · Faster Storage & Offline Stability",
      cl_v2_lead:
        "Focused on rock-solid local persistence, right-click quote clipping, and faster popup startup.",
      cl_v2_1: "Local-first asset loading for instant offline startup.",
      cl_v2_2: "Right-click Save Selection as Note with automatic source URL.",
      cl_v2_3: "Keyboard shortcuts (Alt+S and Alt+N) with save confirmation notifications.",

      // Support Page
      sup_kicker: "Help & Contact",
      sup_h: "How can we help?",
      sup_sub:
        "Quick guides for Side Panel mode, keyboard shortcuts, and Chrome's built-in AI, plus direct support.",
      sup_g1_h: "Switch Side Panel & Classic Popup",
      sup_g1_p:
        "Click the Settings gear inside Noty and choose Side Panel (stays open beside tabs) or Classic Popup (compact toolbar window). Your preference applies immediately.",
      sup_g2_h: "Keyboard Shortcuts",
      sup_g2_p:
        "Use Alt+S to bookmark the active tab, Alt+N to start a note, Ctrl+Shift+S (Cmd+Shift+S on Mac) to open Noty, and / inside Noty to focus search. Customize shortcuts at chrome://extensions/shortcuts.",
      sup_g3_h: "Enable Chrome Built-in AI",
      sup_g3_p:
        "Ask My Notes uses Chrome's native Gemini Nano model on supported desktop Chrome (v138+). Open Settings -> On-Device AI to check model availability or trigger the one-time Chrome model download.",
      sup_g4_h: "Backup & Import Data",
      sup_g4_p:
        "Open Settings -> Data to export your entire workspace as JSON (for full restore) or Markdown (.md), or import an existing Chrome bookmarks HTML file into folders.",
      sup_contact_h: "Direct Support",
      sup_contact_p:
        "Spotted a bug, have a feature idea, or need help migrating notes? Reach out directly.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "Report bugs, suggest features, or follow upcoming updates in the official Noty repository.",
      sup_gh_btn: "Open GitHub Issues",
      sup_mail_h: "Direct Email",
      sup_mail_p:
        "Prefer email for private questions or store support? Write directly or copy the address in one click.",
      sup_mail_send: "Send Email",
      sup_mail_copy: "Copy Email",
      sup_mail_copied: "Copied!",

      // 404 Page
      nf_h: "Page not found.",
      nf_p:
        "The link you followed may have moved. Head back to the Noty homepage or browse Support.",
      nf_home: "Back to Home",
    },

    es: {
      nav_features: "Funciones",
      nav_how: "Cómo funciona",
      nav_ai: "IA local",
      nav_changelog: "Novedades",
      nav_support: "Soporte",
      nav_privacy: "Privacidad",
      nav_add_chrome: "Añadir a Chrome",
      nav_menu: "Menú",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      hero_title_1: "Notas y enlaces junto a tus pestañas.",
      hero_title_2: "Mantén el enfoque. Cuida tu privacidad.",
      hero_sub:
        "Un espacio rápido y sin conexión en el panel lateral de Chrome. Guarda páginas en un clic, completa tareas, organiza con carpetas de color y consulta tus notas en privado.",
      hero_cta_primary: "Añadir a Chrome · Gratis",
      hero_cta_secondary: "Novedades de v3.0",
      hero_clip_kicker: "Recorte rápido",
      hero_clip_title: "Texto guardado como nota",
      hero_clip_sub: "Fuente: developer.mozilla.org",
      hero_progress_title: "Lista de lanzamiento",
      hero_progress_done: "completadas",
      hero_folders_sub: "Autoordenadas por color",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "IA 100% en tu dispositivo",
      hero_ai_sub: "Sin clave API · Sin nube",
      hero_article_h: "Guía de diseño CSS Grid",
      hero_article_p1: "Las interfaces modernas usan ",
      hero_article_hl: "consultas de contenedor y propiedades lógicas",
      hero_article_p2: " para verse nítidas en cualquier ancho.",
      hero_clip_hint: "Selecciona texto y guárdalo con su enlace",
      hero_clip_btn: "Guardar cita",
      hero_clip_saved: "¡Guardado!",

      demo_ask: "Preguntar",
      demo_all: "Todo",
      demo_notes: "Notas",
      demo_links: "Enlaces",
      demo_search: "Buscar notas y enlaces...",
      demo_items_count: "elementos",
      demo_this_site: "Este sitio (1)",
      demo_all_folders: "Todas",
      demo_note1_title: "Lista de lanzamiento",
      demo_task_1: "Revisar iconos de Chrome Store",
      demo_task_2: "Probar diseño RTL en árabe",
      demo_task_3: "Publicar Noty v3.0.0",
      demo_tasks_unit: "tareas",
      demo_link1_title: "Guía JavaScript MDN",
      demo_note2_title: "Notas de diseño",
      demo_note3_title: "Cita guardada · Diseño CSS",
      demo_save_page: "Guardar página",
      demo_saved_page: "Guardada",
      demo_new_note: "Nueva nota",
      demo_ask_title: "Preguntar a mis notas",
      demo_ask_q1: "¿Tareas abiertas?",
      demo_ask_q2: "¿Enlaces guardados?",
      demo_ask_a1:
        "Te queda 1 tarea pendiente en tu lista: Publicar Noty v3.0.0.",
      demo_ask_a1_all:
        "Todas las tareas de la lista de lanzamiento están completas (3/3).",
      demo_ask_a2:
        "Guardaste Guía JavaScript MDN de developer.mozilla.org en Docs.",
      demo_theme_tip: "Cambiar Claro / Oscuro mate",
      folder_work: "Trabajo",
      folder_docs: "Docs",
      folder_study: "Estudio",
      folder_tools: "Herram.",

      bento_h1: "Todo lo que necesitas, ",
      bento_h2: "justo donde navegas.",
      bento_p:
        "Sin pestañas extra ni cuentas obligatorias. Captura enlaces, notas y tareas sin perder el ritmo.",
      bento_1_h: "Captura en 1 clic y filtro del sitio",
      bento_1_p:
        "Guarda cualquier pestaña al instante, obtén el icono real del sitio y filtra notas para la página que estás viendo.",
      bento_1_saved: "Guardado",
      bento_1_quote: "Clic derecho -> Guardar selección como nota",
      bento_1_source: "Fuente",
      bento_1_site_pill: "Este sitio (3)",
      bento_1_site_hint: "Contexto inmediato de la pestaña activa",
      bento_2_h: "Notas visuales y listas de tareas",
      bento_2_p:
        "Escribe - [ ] para crear tareas interactivas, añade color y sigue el progreso desde la lista principal.",
      bento_2_task1: "Revisar enlaces de investigación",
      bento_2_task2: "Enviar presentación final",
      bento_2_task3: "Exportar copia en Markdown",
      bento_3_h: "Carpetas de color y #etiquetas",
      bento_3_p:
        "Clasifica enlaces automáticamente en Lectura, Videos, Herramientas y Referencia o crea tus propias carpetas.",

      how_h: "Cómo funciona",
      how_p: "Sin configuración. Funciona en cuanto lo instalas.",
      how_tab_sp: "Panel lateral",
      how_tab_pop: "Ventana clásica",
      how_sp_1_h: "Ábrelo junto a cualquier web",
      how_sp_1_p:
        "Haz clic en el icono de Noty para acoplarlo en el panel lateral de Chrome mientras cambias de pestaña.",
      how_sp_2_h: "Guarda pestañas, citas y tareas",
      how_sp_2_p:
        "Guarda la página activa en un clic, usa el clic derecho para recortar texto con su origen o crea una lista.",
      how_sp_3_h: "Busca o consulta tus notas en privado",
      how_sp_3_p:
        "Filtra por carpeta, #etiqueta o sitio actual, o abre Preguntar a mis notas sin conexión.",
      how_pop_1_h: "Ventana emergente compacta",
      how_pop_1_p:
        "Cambia a Ventana clásica desde Ajustes si prefieres un panel rápido de 400x600 que se cierra al salir.",
      how_pop_2_h: "La misma captura rápida y listas",
      how_pop_2_p:
        "Todos los atajos, carpetas, barras de progreso y recortes funcionan igual en ambos modos.",
      how_pop_3_h: "Alterna en un toque",
      how_pop_3_p:
        "Pasa entre Panel lateral y Ventana clásica en cualquier momento sin perder tu trabajo.",
      shortcuts_label: "Atajos de teclado integrados",
      shortcut_open: "Abrir Noty",
      shortcut_save: "Guardar pestaña",
      shortcut_note: "Nueva nota",
      shortcut_search: "Buscar",

      ai_kicker: "IA integrada de Chrome",
      ai_h1: "Pregunta a tus notas.",
      ai_h2: "Sin nube. Sin claves.",
      ai_p:
        "Impulsado por el modelo Gemini Nano integrado en Chrome. Resume notas, corrige textos, crea listas o consulta tu espacio completamente en local.",
      ai_li_1: "100% gratis en Chrome de escritorio compatible",
      ai_li_2: "Tus notas nunca salen de tu ordenador",
      ai_li_3: "Las fuentes clicables te llevan directo a la nota",
      ai_tab_1: "Tareas abiertas",
      ai_tab_2: "Resumir nota",
      ai_tab_3: "Enlaces recientes",
      ai_q_1: "Lista mis tareas pendientes",
      ai_a_1:
        "Te queda 1 tarea pendiente en tu lista de lanzamiento:\n• Publicar Noty v3.0.0 en Chrome Web Store",
      ai_s_1: "Lista de lanzamiento",
      ai_q_2: "Resume mis Notas de diseño",
      ai_a_2:
        "Puntos clave: azul cobalto sólido (#2454FF), modo oscuro carbón mate, fuentes locales Plus Jakarta Sans + Cairo e iconos nítidos de 24px.",
      ai_s_2: "Notas de diseño",
      ai_q_3: "¿Qué enlaces guardé hace poco?",
      ai_a_3:
        "Guardaste Guía JavaScript MDN (developer.mozilla.org) en Docs y Repositorio Noty (github.com) en Herramientas.",
      ai_s_3: "Guía JavaScript MDN",
      ai_input_placeholder: "Pregunta a tus notas...",

      grid_h_pre: "Hecho para enfocarte, en ",
      grid_h_post: " idiomas.",
      grid_p:
        "English, Español, Bahasa Indonesia, Français, Português y العربية (RTL completo).",
      feat_1_h: "Panel lateral y popup",
      feat_1_p:
        "Mantén tus notas visibles mientras navegas o cambia al popup clásico cuando quieras.",
      feat_2_h: "Sin registro y privado",
      feat_2_p:
        "Sin cuentas, sin rastreadores ni servidores externos. Todo queda en Chrome.",
      feat_3_h: "100% listo sin conexión",
      feat_3_p:
        "Fuentes, iconos, notas y listas cargan al instante incluso sin internet.",
      feat_4_h: "Exportar JSON y Markdown",
      feat_4_p:
        "Tus notas nunca quedan encerradas. Descarga copias .md o JSON cuando quieras.",
      feat_5_h: "Importar marcadores",
      feat_5_p:
        "Importa tu archivo HTML de marcadores de Chrome y ordénalo en carpetas automáticamente.",
      feat_6_h: "Claro limpio y oscuro mate",
      feat_6_p:
        "Modo claro nítido y modo oscuro carbón neutro sin destellos al abrir.",

      faq_h1: "Preguntas, ",
      faq_h2: "resueltas.",
      faq_1_q: "¿Noty es completamente gratis?",
      faq_1_a:
        "Sí. Noty es 100% gratuito, sin suscripciones, sin límites de pago ni cuentas obligatorias.",
      faq_2_q: "¿Dónde se guardan mis notas y enlaces?",
      faq_2_a:
        "Todas tus notas, enlaces, carpetas y preferencias se guardan localmente en Chrome mediante chrome.storage.local. Puedes exportarlo todo en JSON o Markdown cuando quieras.",
      faq_3_q: "¿Cómo funciona la IA local integrada de Chrome?",
      faq_3_a:
        "Noty utiliza directamente el modelo local LanguageModel (Gemini Nano) de Chrome de escritorio. Tus notas se procesan en tu equipo sin claves API ni envíos a la nube.",
      faq_4_q: "¿Puedo volver a la ventana emergente clásica?",
      faq_4_a:
        "Sí. Abre Ajustes en Noty y alterna entre Panel lateral y Ventana clásica en un solo clic.",

      cta_h: "Tu navegador, por fin organizado.",
      cta_p: "Gratis para siempre. Sin registro. Listo en 2 segundos.",
      cta_privacy: "Leer política de privacidad",

      priv_kicker: "Política de privacidad",
      priv_h: "Privado por diseño. Local por defecto.",
      priv_sub:
        "Noty funciona de forma local. Tus notas, listas, carpetas y enlaces te pertenecen solo a ti y permanecen dentro de tu navegador Chrome.",
      priv_updated: "Última actualización: noviembre de 2026 · Aplica a Noty v3.0.0 y posteriores",
      priv_hl_1_t: "Cero rastreo",
      priv_hl_1_p: "Sin analíticas, telemetría, anuncios ni rastreadores.",
      priv_hl_2_t: "Almacenamiento local",
      priv_hl_2_p: "Guardado solo en tu dispositivo con el almacenamiento de Chrome.",
      priv_hl_3_t: "IA en tu dispositivo",
      priv_hl_3_p: "Procesamiento local con Gemini Nano de Chrome. Sin nube.",
      priv_hl_4_t: "Sin cuentas",
      priv_hl_4_p: "No existen registros, inicios de sesión ni servidores de Noty.",
      priv_s1_h: "1. Qué datos guarda Noty",
      priv_s1_p: "Noty solo almacena el contenido que creas o guardas voluntariamente:",
      priv_s1_l1: "Notas, listas de tareas, títulos, colores y #etiquetas que escribes.",
      priv_s1_l2: "URLs, títulos e iconos de páginas que decides guardar o recortar.",
      priv_s1_l3: "Carpetas personalizadas y preferencias (tema, idioma, modo Panel lateral o Popup).",
      priv_s1_p2:
        "Todos los datos permanecen en tu dispositivo con chrome.storage.local. Noty no opera bases de datos remotas ni sube tu información a servidores externos.",
      priv_s2_h: "2. IA local integrada de Chrome",
      priv_s2_p:
        "Funciones opcionales como Preguntar a mis notas y Asistente IA utilizan la API local LanguageModel (Gemini Nano) de Chrome. Todo se procesa localmente en tu equipo sin claves API ni envíos a servidores externos.",
      priv_s3_h: "3. Iconos de sitios web",
      priv_s3_p:
        "Al guardar una página, Noty captura el icono de la pestaña directamente desde Chrome. Si falta el icono, puede cargar el favicon público desde DuckDuckGo, el servicio de favicons de Google o el /favicon.ico del sitio guardado. Solo se consulta el dominio del enlace; nunca se envía texto de notas ni historial.",
      priv_s4_h: "4. Permisos explicados",
      priv_s4_p: "Noty solicita únicamente los permisos mínimos necesarios:",
      perm_storage: "Guarda tus notas, enlaces, carpetas y ajustes localmente en Chrome.",
      perm_sidepanel: "Muestra Noty en el panel lateral de Chrome junto a tus pestañas.",
      perm_activetab: "Lee la URL, título e icono de la pestaña actual solo cuando guardas una página o filtras el sitio activo.",
      perm_context: "Añade accesos de clic derecho para guardar páginas, enlaces o citas.",
      perm_notif: "Muestra avisos breves de confirmación al guardar con atajos o menú contextual.",
      perm_tabs: "Solo se solicita si activas la actualización automática del sitio activo al cambiar de pestaña.",
      perm_opt_badge: "Opcional",
      priv_s5_h: "5. Tu control y portabilidad",
      priv_s5_l1: "Exporta todas tus notas y enlaces en cualquier momento en Markdown (.md) o JSON.",
      priv_s5_l2: "Elimina elementos individuales, borra todos los datos desde Ajustes o desinstala Noty para limpiar el almacenamiento local.",
      priv_s6_h: "6. Contacto",
      priv_s6_p: "¿Preguntas sobre esta política? Escríbenos por correo o abre un issue en GitHub:",

      cl_kicker: "Historial de cambios",
      cl_h: "Novedades en Noty.",
      cl_sub: "Cada actualización enfocada en rapidez, diseño cuidado y privacidad local.",
      cl_v3_date: "Noviembre de 2026 · Última versión",
      cl_v3_h: "Noty 3.0 · Panel lateral e IA en el dispositivo",
      cl_v3_lead:
        "Rediseño completo pensado para el panel lateral de Chrome, listas interactivas, carpetas personalizadas, 6 idiomas e IA local Gemini Nano.",
      cl_v3_g1: "Espacio y navegación",
      cl_v3_g1_1: "Modo Panel lateral por defecto con cambio en 1 clic a Ventana clásica.",
      cl_v3_g1_2: "Diseño adaptable que pasa a 2 columnas en paneles laterales anchos.",
      cl_v3_g1_3: "Barras de progreso interactivas directo en las tarjetas de inicio.",
      cl_v3_g1_4: "Captura inteligente de favicons reales sin permisos extra.",
      cl_v3_g2: "IA local integrada en Chrome",
      cl_v3_g2_1: "Chat Preguntar a mis notas con memoria de conversación y Gemini Nano local.",
      cl_v3_g2_2: "Asistente IA en el editor: Resumir, Corregir y Convertir en lista.",
      cl_v3_g2_3: "Fuentes clicables que abren directamente la nota o enlace citado.",
      cl_v3_g3: "Diseño táctil renovado",
      cl_v3_g3_1: "Modo claro limpio y modo oscuro carbón neutro sin destellos blancos.",
      cl_v3_g3_2: "Fuentes locales Plus Jakarta Sans + Cairo (RTL) e iconos geométricos de 24px.",
      cl_v3_g3_3: "Carpetas de color, etiquetas limpias y microanimaciones a 60fps.",
      cl_v3_g4: "Idiomas y exportación",
      cl_v3_g4_1: "Traducción completa a 6 idiomas incluyendo árabe RTL.",
      cl_v3_g4_2: "Exportación limpia a Markdown y JSON e importación de marcadores HTML.",
      cl_v2_date: "Junio de 2025",
      cl_v2_h: "Noty 2.3 · Almacenamiento más rápido",
      cl_v2_lead:
        "Enfocada en estabilidad sin conexión, recorte de citas con clic derecho y arranque instantáneo.",
      cl_v2_1: "Recursos locales para carga instantánea sin internet.",
      cl_v2_2: "Clic derecho para guardar selección como nota con enlace de origen.",
      cl_v2_3: "Atajos Alt+S y Alt+N con confirmación rápida.",

      sup_kicker: "Ayuda y contacto",
      sup_h: "¿En qué podemos ayudarte?",
      sup_sub:
        "Guías rápidas para el Panel lateral, atajos de teclado e IA local de Chrome, además de soporte directo.",
      sup_g1_h: "Cambiar Panel lateral y Popup",
      sup_g1_p:
        "Abre Ajustes dentro de Noty y elige Panel lateral (siempre visible junto a tus pestañas) o Popup clásico. El cambio se aplica al instante.",
      sup_g2_h: "Atajos de teclado",
      sup_g2_p:
        "Usa Alt+S para guardar la pestaña activa, Alt+N para nueva nota, Ctrl+Shift+S para abrir Noty y / para buscar. Personalízalos en chrome://extensions/shortcuts.",
      sup_g3_h: "Activar la IA local de Chrome",
      sup_g3_p:
        "Preguntar a mis notas usa Gemini Nano integrado en Chrome de escritorio (v138+). Revisa Ajustes -> IA en el dispositivo para comprobar el estado del modelo.",
      sup_g4_h: "Copias de seguridad e importación",
      sup_g4_p:
        "En Ajustes -> Datos puedes exportar todo en JSON o Markdown (.md), o importar tus marcadores de Chrome en formato HTML.",
      sup_contact_h: "Soporte directo",
      sup_contact_p:
        "¿Encontraste un error, tienes una idea o necesitas ayuda? Contáctanos directamente.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "Reporta fallos, sugiere mejoras o sigue las próximas versiones en el repositorio oficial.",
      sup_gh_btn: "Abrir GitHub Issues",
      sup_mail_h: "Correo directo",
      sup_mail_p:
        "¿Prefieres escribir por correo? Envíanos un mensaje o copia la dirección en un clic.",
      sup_mail_send: "Enviar correo",
      sup_mail_copy: "Copiar correo",
      sup_mail_copied: "¡Copiado!",

      nf_h: "Página no encontrada.",
      nf_p: "El enlace puede haberse movido. Vuelve al inicio de Noty o visita Soporte.",
      nf_home: "Volver al inicio",
    },

    id: {
      nav_features: "Fitur",
      nav_how: "Cara kerja",
      nav_ai: "AI Lokal",
      nav_changelog: "Pembaruan",
      nav_support: "Bantuan",
      nav_privacy: "Privasi",
      nav_add_chrome: "Tambah ke Chrome",
      nav_menu: "Menu",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      hero_title_1: "Catatan & tautan di samping tab Anda.",
      hero_title_2: "Tetap fokus. Tetap privat.",
      hero_sub:
        "Ruang kerja Side Panel yang cepat dan offline untuk Chrome. Simpan halaman dalam satu klik, centang tugas, atur folder warna, dan tanya catatan Anda secara privat.",
      hero_cta_primary: "Tambah ke Chrome · Gratis",
      hero_cta_secondary: "Yang baru di v3.0",
      hero_clip_kicker: "Klip 1-Klik",
      hero_clip_title: "Teks tersimpan sebagai catatan",
      hero_clip_sub: "Sumber: developer.mozilla.org",
      hero_progress_title: "Checklist Rilis",
      hero_progress_done: "selesai",
      hero_folders_sub: "Otomatis rapi & berwarna",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "AI 100% di Perangkat",
      hero_ai_sub: "Tanpa API key · Tanpa cloud",
      hero_article_h: "Panduan CSS Layout & Grid",
      hero_article_p1: "Antarmuka modern memakai ",
      hero_article_hl: "CSS container queries dan properti logis",
      hero_article_p2: " agar tetap tajam di semua ukuran.",
      hero_clip_hint: "Sorot teks & simpan dengan tautan sumber",
      hero_clip_btn: "Simpan Kutipan",
      hero_clip_saved: "Tersimpan!",

      demo_ask: "Tanya",
      demo_all: "Semua",
      demo_notes: "Catatan",
      demo_links: "Tautan",
      demo_search: "Cari catatan & tautan...",
      demo_items_count: "item",
      demo_this_site: "Situs ini (1)",
      demo_all_folders: "Semua Folder",
      demo_note1_title: "Checklist Rilis Produk",
      demo_task_1: "Siapkan ikon Chrome Web Store",
      demo_task_2: "Uji tampilan Arab RTL",
      demo_task_3: "Publikasikan Noty v3.0.0",
      demo_tasks_unit: "tugas",
      demo_link1_title: "Panduan JavaScript MDN",
      demo_note2_title: "Catatan Sistem Desain",
      demo_note3_title: "Kutipan · CSS Layout",
      demo_save_page: "Simpan Halaman",
      demo_saved_page: "Tersimpan",
      demo_new_note: "Catatan Baru",
      demo_ask_title: "Tanya Catatan Saya",
      demo_ask_q1: "Tugas terbuka?",
      demo_ask_q2: "Tautan tersimpan?",
      demo_ask_a1:
        "Masih ada 1 tugas terbuka di checklist Anda: Publikasikan Noty v3.0.0.",
      demo_ask_a1_all:
        "Semua tugas pada Checklist Rilis Produk sudah selesai (3/3).",
      demo_ask_a2:
        "Anda menyimpan Panduan JavaScript MDN dari developer.mozilla.org di folder Docs.",
      demo_theme_tip: "Ganti Terang / Gelap Matte",
      folder_work: "Kerja",
      folder_docs: "Docs",
      folder_study: "Belajar",
      folder_tools: "Alat",

      bento_h1: "Semua yang Anda butuhkan, ",
      bento_h2: "tepat saat menjelajah.",
      bento_p:
        "Tanpa tab tambahan, tanpa akun wajib. Tangkap tautan, catatan, dan tugas tanpa memecah fokus.",
      bento_1_h: "Simpan 1-Klik & Filter Situs",
      bento_1_p:
        "Simpan tab apa saja seketika, ambil favicon asli situs secara otomatis, dan saring catatan untuk situs yang sedang Anda buka.",
      bento_1_saved: "Tersimpan",
      bento_1_quote: "Klik kanan kutipan -> Simpan Pilihan sebagai Catatan",
      bento_1_source: "Sumber",
      bento_1_site_pill: "Situs ini (3)",
      bento_1_site_hint: "Konteks instan untuk tab aktif",
      bento_2_h: "Catatan Visual & Checklist",
      bento_2_p:
        "Ketik - [ ] untuk tugas interaktif, beri aksen warna, dan pantau progres langsung dari beranda.",
      bento_2_task1: "Tinjau tautan riset",
      bento_2_task2: "Kirim presentasi akhir",
      bento_2_task3: "Ekspor cadangan Markdown",
      bento_3_h: "Folder Warna & #Tag",
      bento_3_p:
        "Kelompokkan tautan otomatis ke Bacaan, Video, Alat, dan Referensi atau buat folder sendiri.",

      how_h: "Cara kerja",
      how_p: "Tanpa pengaturan rumit. Langsung jalan setelah dipasang.",
      how_tab_sp: "Side Panel",
      how_tab_pop: "Popup Klasik",
      how_sp_1_h: "Buka di samping halaman web",
      how_sp_1_p:
        "Klik ikon Noty untuk menempel rapi di Side Panel Chrome sambil berpindah antar tab.",
      how_sp_2_h: "Simpan tab, klip kutipan & centang tugas",
      how_sp_2_p:
        "Simpan halaman aktif dalam satu klik, klik kanan teks sorotan untuk menyimpannya beserta sumber, atau buat checklist.",
      how_sp_3_h: "Cari atau tanya catatan secara privat",
      how_sp_3_p:
        "Saring berdasarkan folder, #tag, atau situs aktif, atau buka Tanya Catatan Saya secara offline.",
      how_pop_1_h: "Popup toolbar ringkas",
      how_pop_1_p:
        "Pindah ke Popup Klasik kapan saja di Pengaturan jika Anda suka jendela cepat 400x600.",
      how_pop_2_h: "Fitur lengkap di kedua mode",
      how_pop_2_p:
        "Semua pintasan, warna folder, bilah progres checklist, dan klip klik kanan bekerja identik.",
      how_pop_3_h: "Ganti mode dalam satu klik",
      how_pop_3_p:
        "Beralih antara Side Panel dan Popup Klasik kapan pun tanpa kehilangan data.",
      shortcuts_label: "Pintasan keyboard bawaan",
      shortcut_open: "Buka Noty",
      shortcut_save: "Simpan tab",
      shortcut_note: "Catatan baru",
      shortcut_search: "Cari",

      ai_kicker: "AI Bawaan Chrome",
      ai_h1: "Tanya catatan Anda.",
      ai_h2: "Tanpa cloud. Tanpa kunci API.",
      ai_p:
        "Didukung langsung oleh model Gemini Nano bawaan Chrome. Ringkas catatan, koreksi teks, ubah menjadi checklist, atau tanya ruang kerja Anda sepenuhnya secara lokal.",
      ai_li_1: "100% gratis di Chrome desktop yang mendukung",
      ai_li_2: "Catatan Anda tidak pernah keluar dari komputer",
      ai_li_3: "Pil sumber yang bisa diklik langsung membuka catatan",
      ai_tab_1: "Tugas terbuka",
      ai_tab_2: "Ringkas catatan",
      ai_tab_3: "Tautan terbaru",
      ai_q_1: "Daftar tugas checklist yang belum selesai",
      ai_a_1:
        "Masih ada 1 tugas terbuka di checklist rilis Anda:\n• Publikasikan Noty v3.0.0 ke Chrome Web Store",
      ai_s_1: "Checklist Rilis Produk",
      ai_q_2: "Ringkas Catatan Sistem Desain saya",
      ai_a_2:
        "Poin utama: aksen biru kobalt (#2454FF), tema gelap charcoal matte, font lokal Plus Jakarta Sans + Cairo, dan ikon 24px tajam.",
      ai_s_2: "Catatan Sistem Desain",
      ai_q_3: "Tautan apa yang baru saya simpan?",
      ai_a_3:
        "Anda baru menyimpan Panduan JavaScript MDN (developer.mozilla.org) di Docs dan Repositori Noty (github.com) di Alat.",
      ai_s_3: "Panduan JavaScript MDN",
      ai_input_placeholder: "Tanya catatan Anda...",

      grid_h_pre: "Dirancang untuk fokus, dalam ",
      grid_h_post: " bahasa.",
      grid_p:
        "English, Español, Bahasa Indonesia, Français, Português & العربية (RTL penuh).",
      feat_1_h: "Side Panel & Popup",
      feat_1_p:
        "Biarkan catatan tetap terbuka saat browsing atau gunakan Popup Klasik kapan saja.",
      feat_2_h: "Tanpa Daftar & Privat",
      feat_2_p:
        "Tanpa akun, tanpa pelacak, tanpa server pihak ketiga. Semua tetap di Chrome.",
      feat_3_h: "100% Siap Offline",
      feat_3_p:
        "Font, ikon, catatan, dan checklist terbuka seketika walau tanpa internet.",
      feat_4_h: "Ekspor JSON & Markdown",
      feat_4_p:
        "Data Anda tidak terkunci. Unduh cadangan .md atau JSON penuh kapan saja.",
      feat_5_h: "Impor Bookmark Chrome",
      feat_5_p:
        "Masukkan file HTML bookmark Chrome Anda dan rapikan otomatis ke dalam folder.",
      feat_6_h: "Terang Bersih & Gelap Matte",
      feat_6_p:
        "Mode terang putih bersih dan mode gelap charcoal netral tanpa kilatan layar.",

      faq_h1: "Pertanyaan, ",
      faq_h2: "terjawab.",
      faq_1_q: "Apakah Noty sepenuhnya gratis?",
      faq_1_a:
        "Ya. Noty 100% gratis tanpa langganan, tanpa fitur terkunci, dan tanpa pendaftaran akun.",
      faq_2_q: "Di mana catatan dan tautan saya disimpan?",
      faq_2_a:
        "Semua catatan, tautan, folder, dan pengaturan disimpan secara lokal di Chrome Anda melalui chrome.storage.local. Anda dapat mengekspornya kapan saja sebagai JSON atau Markdown.",
      faq_3_q: "Bagaimana cara kerja AI Lokal bawaan Chrome?",
      faq_3_a:
        "Noty terhubung langsung ke LanguageModel lokal Chrome (Gemini Nano) di Chrome desktop. Semua diproses lokal di perangkat Anda tanpa kunci API dan tanpa server cloud.",
      faq_4_q: "Bisakah saya kembali ke jendela Popup klasik?",
      faq_4_a:
        "Bisa. Buka Pengaturan di dalam Noty lalu ganti antara Side Panel dan Popup Klasik dalam satu klik.",

      cta_h: "Browser Anda, akhirnya tertata rapi.",
      cta_p: "Gratis selamanya. Tanpa daftar. Siap dalam 2 detik.",
      cta_privacy: "Baca Kebijakan Privasi",

      priv_kicker: "Kebijakan Privasi",
      priv_h: "Privat sejak awal. Lokal secara bawaan.",
      priv_sub:
        "Noty dibangun dengan prinsip lokal. Catatan, checklist, folder, dan tautan Anda sepenuhnya milik Anda dan tetap di dalam Chrome.",
      priv_updated: "Terakhir diperbarui: November 2026 · Berlaku untuk Noty v3.0.0 ke atas",
      priv_hl_1_t: "Tanpa Pelacakan",
      priv_hl_1_p: "Tidak ada analitik, telemetri, iklan, atau pelacak pihak ketiga.",
      priv_hl_2_t: "Penyimpanan Lokal",
      priv_hl_2_p: "Disimpan khusus di perangkat Anda melalui penyimpanan Chrome.",
      priv_hl_3_t: "AI di Perangkat",
      priv_hl_3_p: "Berjalan lokal dengan Chrome Gemini Nano. Tanpa cloud.",
      priv_hl_4_t: "Tanpa Akun",
      priv_hl_4_p: "Tidak ada pendaftaran, login, atau server eksternal Noty.",
      priv_s1_h: "1. Data yang Disimpan Noty",
      priv_s1_p: "Noty hanya menyimpan konten yang Anda buat atau simpan sendiri:",
      priv_s1_l1: "Catatan, checklist, judul, aksen warna, dan #tag yang Anda tulis.",
      priv_s1_l2: "URL, judul, dan favicon tab dari halaman yang Anda simpan atau klip.",
      priv_s1_l3: "Folder kustom dan preferensi antarmuka (tema, bahasa, mode Side Panel atau Popup).",
      priv_s1_p2:
        "Seluruh data disimpan lokal pada perangkat Anda menggunakan chrome.storage.local. Noty tidak memiliki server database jarak jauh dan tidak pernah mengunggah data Anda.",
      priv_s2_h: "2. AI Lokal Bawaan Chrome",
      priv_s2_p:
        "Fitur opsional seperti Tanya Catatan Saya dan Bantuan AI memakai API lokal LanguageModel Chrome (Gemini Nano). Pemrosesan terjadi sepenuhnya di komputer Anda tanpa API key dan tanpa pengiriman ke server AI eksternal.",
      priv_s3_h: "3. Favicon Situs Web",
      priv_s3_p:
        "Saat menyimpan halaman, Noty mengambil favicon langsung dari tab Chrome. Jika ikon belum tersedia, Noty dapat memuat favicon publik dari DuckDuckGo, layanan favicon Google, atau /favicon.ico situs tersebut. Hanya domain tautan yang diminta; teks catatan dan riwayat browsing tidak pernah dikirim.",
      priv_s4_h: "4. Penjelasan Izin",
      priv_s4_p: "Noty hanya meminta izin minimum yang diperlukan:",
      perm_storage: "Menyimpan catatan, tautan, folder, dan pengaturan secara lokal di Chrome.",
      perm_sidepanel: "Membuka Noty di Side Panel Chrome di samping tab Anda.",
      perm_activetab: "Membaca URL, judul, dan ikon tab saat ini hanya ketika Anda menyimpan halaman atau menyaring situs aktif.",
      perm_context: "Menambahkan menu klik kanan untuk menyimpan halaman, tautan, atau kutipan.",
      perm_notif: "Menampilkan notifikasi konfirmasi singkat saat menyimpan via pintasan atau klik kanan.",
      perm_tabs: "Hanya diminta jika Anda mengaktifkan pembaruan konteks situs aktif otomatis antar tab.",
      perm_opt_badge: "Opsional",
      priv_s5_h: "5. Kendali & Portabilitas Data",
      priv_s5_l1: "Ekspor seluruh catatan dan tautan kapan saja dalam format Markdown (.md) atau JSON.",
      priv_s5_l2: "Hapus item tertentu, bersihkan semua data di Pengaturan, atau copot Noty untuk menghapus data lokal.",
      priv_s6_h: "6. Kontak",
      priv_s6_p: "Ada pertanyaan mengenai Kebijakan Privasi ini? Hubungi langsung via email atau GitHub:",

      cl_kicker: "Catatan Rilis",
      cl_h: "Yang baru di Noty.",
      cl_sub: "Setiap pembaruan berfokus pada kecepatan, desain bersih, dan privasi lokal.",
      cl_v3_date: "November 2026 · Terbaru",
      cl_v3_h: "Noty 3.0 · Side Panel & AI di Perangkat",
      cl_v3_lead:
        "Desain ulang total untuk Side Panel Chrome, checklist interaktif, folder kustom, 6 bahasa, dan AI lokal Gemini Nano.",
      cl_v3_g1: "Ruang Kerja & Navigasi",
      cl_v3_g1_1: "Mode Side Panel bawaan dengan tombol 1-klik ke Popup Klasik.",
      cl_v3_g1_2: "Tata letak responsif yang melebar menjadi 2 kolom di Side Panel lebar.",
      cl_v3_g1_3: "Bilah progres checklist langsung pada kartu beranda.",
      cl_v3_g1_4: "Pengambilan favicon asli situs tanpa izin tambahan.",
      cl_v3_g2: "AI Lokal Bawaan Chrome",
      cl_v3_g2_1: "Obrolan Tanya Catatan Saya dengan memori percakapan via Gemini Nano lokal.",
      cl_v3_g2_2: "Bantuan AI di editor: Ringkas, Koreksi, dan Ubah ke Checklist.",
      cl_v3_g2_3: "Pil sumber yang dapat diklik untuk langsung membuka catatan terkait.",
      cl_v3_g3: "Desain Taktil Baru",
      cl_v3_g3_1: "Mode terang bersih & mode gelap charcoal matte tanpa kilatan putih.",
      cl_v3_g3_2: "Font offline Plus Jakarta Sans + Cairo (RTL) dan ikon 24px kustom.",
      cl_v3_g3_3: "Folder warna kustom, label rapi, dan animasi halus 60fps.",
      cl_v3_g4: "Bahasa & Ekspor",
      cl_v3_g4_1: "Dukungan penuh 6 bahasa termasuk Bahasa Indonesia dan Arab RTL.",
      cl_v3_g4_2: "Ekspor Markdown & JSON bersih serta impor bookmark HTML Chrome.",
      cl_v2_date: "Juni 2025",
      cl_v2_h: "Noty 2.3 · Penyimpanan Lebih Cepat",
      cl_v2_lead:
        "Fokus pada stabilitas offline, klip teks klik kanan, dan pembukaan popup lebih cepat.",
      cl_v2_1: "Aset lokal untuk akses instan tanpa internet.",
      cl_v2_2: "Klik kanan Simpan Pilihan sebagai Catatan beserta URL sumber otomatis.",
      cl_v2_3: "Pintasan keyboard Alt+S dan Alt+N dengan notifikasi konfirmasi.",

      sup_kicker: "Bantuan & Kontak",
      sup_h: "Ada yang bisa kami bantu?",
      sup_sub:
        "Panduan singkat Side Panel, pintasan keyboard, dan AI bawaan Chrome, ditambah dukungan langsung.",
      sup_g1_h: "Beralih Side Panel & Popup",
      sup_g1_p:
        "Buka Pengaturan di dalam Noty lalu pilih Side Panel (tetap terbuka di samping tab) atau Popup Klasik. Perubahan langsung berlaku.",
      sup_g2_h: "Pintasan Keyboard",
      sup_g2_p:
        "Gunakan Alt+S untuk simpan tab, Alt+N untuk catatan baru, Ctrl+Shift+S untuk buka Noty, dan / untuk mencari. Ubah pintasan di chrome://extensions/shortcuts.",
      sup_g3_h: "Mengaktifkan AI Lokal Chrome",
      sup_g3_p:
        "Tanya Catatan Saya memakai Gemini Nano bawaan Chrome desktop (v138+). Buka Pengaturan -> AI di Perangkat untuk mengecek status model.",
      sup_g4_h: "Cadangan & Impor Data",
      sup_g4_p:
        "Buka Pengaturan -> Data untuk ekspor JSON atau Markdown (.md), atau impor file bookmark HTML Chrome Anda.",
      sup_contact_h: "Dukungan Langsung",
      sup_contact_p:
        "Menemukan bug, punya ide fitur, atau butuh bantuan? Hubungi kami langsung.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "Laporkan bug, usulkan fitur baru, atau ikuti pembaruan di repositori resmi Noty.",
      sup_gh_btn: "Buka GitHub Issues",
      sup_mail_h: "Email Langsung",
      sup_mail_p:
        "Lebih nyaman lewat email? Kirim pesan langsung atau salin alamat email dalam satu klik.",
      sup_mail_send: "Kirim Email",
      sup_mail_copy: "Salin Email",
      sup_mail_copied: "Disalin!",

      nf_h: "Halaman tidak ditemukan.",
      nf_p: "Tautan yang Anda buka mungkin telah pindah. Kembali ke beranda Noty atau lihat Bantuan.",
      nf_home: "Kembali ke Beranda",
    },

    fr: {
      nav_features: "Fonctionnalités",
      nav_how: "Fonctionnement",
      nav_ai: "IA locale",
      nav_changelog: "Nouveautés",
      nav_support: "Support",
      nav_privacy: "Confidentialité",
      nav_add_chrome: "Ajouter à Chrome",
      nav_menu: "Menu",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      hero_title_1: "Notes et liens à côté de vos onglets.",
      hero_title_2: "Restez concentré. Restez privé.",
      hero_sub:
        "Un espace rapide et hors ligne dans le panneau latéral de Chrome. Enregistrez une page en un clic, cochez vos tâches, classez par dossiers colorés et interrogez vos notes en privé.",
      hero_cta_primary: "Ajouter à Chrome · Gratuit",
      hero_cta_secondary: "Nouveautés v3.0",
      hero_clip_kicker: "Capture 1-clic",
      hero_clip_title: "Extrait enregistré en note",
      hero_clip_sub: "Source : developer.mozilla.org",
      hero_progress_title: "Checklist de sortie",
      hero_progress_done: "terminées",
      hero_folders_sub: "Tri auto et codes couleur",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "IA 100% sur votre appareil",
      hero_ai_sub: "Sans clé API · Zéro cloud",
      hero_article_h: "Référence CSS Layout & Grid",
      hero_article_p1: "Les interfaces modernes utilisent ",
      hero_article_hl: "les container queries CSS et propriétés logiques",
      hero_article_p2: " pour rester nettes à toute largeur.",
      hero_clip_hint: "Surlignez un texte et capturez-le avec sa source",
      hero_clip_btn: "Capturer",
      hero_clip_saved: "Enregistré !",

      demo_ask: "IA",
      demo_all: "Tout",
      demo_notes: "Notes",
      demo_links: "Liens",
      demo_search: "Rechercher notes et liens...",
      demo_items_count: "éléments",
      demo_this_site: "Ce site (1)",
      demo_all_folders: "Tous dossiers",
      demo_note1_title: "Checklist lancement produit",
      demo_task_1: "Finaliser les icônes Chrome Store",
      demo_task_2: "Tester la mise en page arabe RTL",
      demo_task_3: "Publier Noty v3.0.0",
      demo_tasks_unit: "tâches",
      demo_link1_title: "Guide JavaScript MDN",
      demo_note2_title: "Notes Design System",
      demo_note3_title: "Citation · CSS Layout",
      demo_save_page: "Enregistrer",
      demo_saved_page: "Enregistrée",
      demo_new_note: "Nouvelle note",
      demo_ask_title: "Interroger mes notes",
      demo_ask_q1: "Tâches ouvertes ?",
      demo_ask_q2: "Liens récents ?",
      demo_ask_a1:
        "Il reste 1 tâche ouverte dans votre checklist : Publier Noty v3.0.0.",
      demo_ask_a1_all:
        "Toutes les tâches de la checklist lancement sont terminées (3/3).",
      demo_ask_a2:
        "Vous avez enregistré Guide JavaScript MDN (developer.mozilla.org) dans Docs.",
      demo_theme_tip: "Basculer Clair / Sombre mat",
      folder_work: "Travail",
      folder_docs: "Docs",
      folder_study: "Études",
      folder_tools: "Outils",

      bento_h1: "Tout ce qu'il vous faut, ",
      bento_h2: "là où vous naviguez.",
      bento_p:
        "Aucun onglet en trop, aucun compte requis. Capturez liens, notes et tâches sans couper votre élan.",
      bento_1_h: "Capture en 1 clic et filtre du site",
      bento_1_p:
        "Enregistrez n'importe quel onglet instantanément, récupérez la vraie icône du site et filtrez les notes liées à la page ouverte.",
      bento_1_saved: "Enregistré",
      bento_1_quote: "Clic droit -> Enregistrer la sélection en note",
      bento_1_source: "Source",
      bento_1_site_pill: "Ce site (3)",
      bento_1_site_hint: "Contexte direct de l'onglet actif",
      bento_2_h: "Notes visuelles et checklists",
      bento_2_p:
        "Tapez - [ ] pour créer des tâches cochables, ajoutez des couleurs et suivez l'avancement dès l'accueil.",
      bento_2_task1: "Relire les liens de recherche",
      bento_2_task2: "Envoyer la présentation finale",
      bento_2_task3: "Exporter une sauvegarde Markdown",
      bento_3_h: "Dossiers colorés et #tags",
      bento_3_p:
        "Classez automatiquement vos liens dans Lecture, Vidéos, Outils et Référence, ou créez vos propres dossiers.",

      how_h: "Comment ça marche",
      how_p: "Zéro configuration. Prêt dès l'installation.",
      how_tab_sp: "Panneau latéral",
      how_tab_pop: "Popup classique",
      how_sp_1_h: "Ouvrez-le à côté de vos pages",
      how_sp_1_p:
        "Cliquez sur l'icône Noty pour l'ancrer dans le panneau latéral de Chrome tout en changeant d'onglet.",
      how_sp_2_h: "Enregistrez pages, citations et tâches",
      how_sp_2_p:
        "Mémorisez l'onglet actif en un clic, enregistrez une citation par clic droit avec son lien source, ou notez une checklist.",
      how_sp_3_h: "Recherchez ou interrogez vos notes",
      how_sp_3_p:
        "Filtrez par dossier, #tag ou site en cours, ou ouvrez Interroger mes notes hors ligne.",
      how_pop_1_h: "Fenêtre popup rapide",
      how_pop_1_p:
        "Passez en Popup classique dans les Paramètres pour un format compact 400x600 qui se ferme au clic.",
      how_pop_2_h: "Même rapidité dans les deux modes",
      how_pop_2_p:
        "Tous les raccourcis, dossiers, barres de progression et captures fonctionnent de façon identique.",
      how_pop_3_h: "Changez de mode en un clic",
      how_pop_3_p:
        "Alternez entre Panneau latéral et Popup classique à tout moment selon votre besoin.",
      shortcuts_label: "Raccourcis clavier intégrés",
      shortcut_open: "Ouvrir Noty",
      shortcut_save: "Enregistrer l'onglet",
      shortcut_note: "Nouvelle note",
      shortcut_search: "Rechercher",

      ai_kicker: "IA intégrée de Chrome",
      ai_h1: "Interrogez vos notes.",
      ai_h2: "Zéro cloud. Zéro clé API.",
      ai_p:
        "Propulsé directement par le modèle Gemini Nano intégré dans Chrome. Résumez vos notes, corrigez un brouillon, créez une checklist ou échangez avec vos notes entièrement en local.",
      ai_li_1: "100% gratuit sur Chrome bureau compatible",
      ai_li_2: "Vos notes ne quittent jamais votre ordinateur",
      ai_li_3: "Des sources cliquables ouvrent la note d'origine",
      ai_tab_1: "Tâches ouvertes",
      ai_tab_2: "Résumer la note",
      ai_tab_3: "Liens récents",
      ai_q_1: "Liste mes tâches non terminées",
      ai_a_1:
        "Il reste 1 tâche ouverte dans votre checklist de lancement :\n• Publier Noty v3.0.0 sur le Chrome Web Store",
      ai_s_1: "Checklist lancement produit",
      ai_q_2: "Résume mes Notes Design System",
      ai_a_2:
        "Points clés : bleu cobalt solide (#2454FF), mode sombre charbon mat, polices locales Plus Jakarta Sans + Cairo et icônes 24px nettes.",
      ai_s_2: "Notes Design System",
      ai_q_3: "Quels liens ai-je enregistrés récemment ?",
      ai_a_3:
        "Vous avez enregistré Guide JavaScript MDN (developer.mozilla.org) dans Docs et Dépôt Noty (github.com) dans Outils.",
      ai_s_3: "Guide JavaScript MDN",
      ai_input_placeholder: "Interrogez vos notes...",

      grid_h_pre: "Conçu pour rester concentré, en ",
      grid_h_post: " langues.",
      grid_p:
        "English, Español, Bahasa Indonesia, Français, Português et العربية (RTL complet).",
      feat_1_h: "Panneau latéral & Popup",
      feat_1_p:
        "Gardez vos notes ouvertes en naviguant ou basculez en Popup classique à tout moment.",
      feat_2_h: "Sans inscription & Privé",
      feat_2_p:
        "Aucun compte, aucun traceur, aucun serveur tiers. Tout reste dans Chrome.",
      feat_3_h: "100% prêt hors ligne",
      feat_3_p:
        "Polices, icônes, notes et checklists s'ouvrent instantanément sans connexion.",
      feat_4_h: "Export JSON & Markdown",
      feat_4_p:
        "Vos notes restent à vous. Exportez des sauvegardes .md ou JSON complètes à tout moment.",
      feat_5_h: "Import des favoris Chrome",
      feat_5_p:
        "Importez votre fichier HTML de favoris Chrome avec classement automatique en dossiers.",
      feat_6_h: "Clair net & Sombre mat",
      feat_6_p:
        "Thème clair lumineux et mode sombre charbon neutre sans flash blanc à l'ouverture.",

      faq_h1: "Vos questions, ",
      faq_h2: "nos réponses.",
      faq_1_q: "Noty est-il entièrement gratuit ?",
      faq_1_a:
        "Oui. Noty est 100% gratuit, sans abonnement, sans mur payant et sans création de compte.",
      faq_2_q: "Où sont enregistrés mes notes et mes liens ?",
      faq_2_a:
        "Toutes vos notes, liens, dossiers et réglages restent stockés localement dans Chrome via chrome.storage.local. Vous pouvez tout exporter en JSON ou Markdown à tout moment.",
      faq_3_q: "Comment fonctionne l'IA locale de Chrome ?",
      faq_3_a:
        "Noty utilise directement le modèle local LanguageModel (Gemini Nano) de Chrome bureau. Vos notes sont traitées sur votre appareil sans clé API ni appel cloud.",
      faq_4_q: "Puis-je revenir à la fenêtre Popup classique ?",
      faq_4_a:
        "Oui. Ouvrez les Paramètres de Noty et basculez entre Panneau latéral et Popup classique en un clic.",

      cta_h: "Votre navigateur, enfin organisé.",
      cta_p: "Gratuit pour toujours. Sans inscription. Prêt en 2 secondes.",
      cta_privacy: "Lire la confidentialité",

      priv_kicker: "Politique de confidentialité",
      priv_h: "Privé par conception. Local par défaut.",
      priv_sub:
        "Noty est pensé local-first. Vos notes, checklists, dossiers et liens vous appartiennent exclusivement et restent dans votre navigateur Chrome.",
      priv_updated: "Dernière mise à jour : novembre 2026 · Applicable à Noty v3.0.0 et suivantes",
      priv_hl_1_t: "Zéro suivi",
      priv_hl_1_p: "Aucune analytique, télémétrie, publicité ou traceur tiers.",
      priv_hl_2_t: "Stockage local",
      priv_hl_2_p: "Enregistré uniquement sur votre appareil dans le stockage Chrome.",
      priv_hl_3_t: "IA locale",
      priv_hl_3_p: "Exécutée localement via Chrome Gemini Nano. Zéro cloud.",
      priv_hl_4_t: "Zéro compte",
      priv_hl_4_p: "Aucune inscription, connexion ou serveur externe Noty.",
      priv_s1_h: "1. Données stockées par Noty",
      priv_s1_p: "Noty stocke uniquement ce que vous créez ou enregistrez volontairement :",
      priv_s1_l1: "Vos notes, checklists, titres, couleurs et #tags.",
      priv_s1_l2: "Les URL, titres et icônes des pages que vous enregistrez ou capturez.",
      priv_s1_l3: "Vos dossiers personnalisés et préférences d'interface (thème, langue, mode d'ouverture).",
      priv_s1_p2:
        "Toutes ces données sont stockées localement via chrome.storage.local. Noty n'exploite aucune base distante et n'envoie jamais vos contenus à nos serveurs.",
      priv_s2_h: "2. IA locale intégrée de Chrome",
      priv_s2_p:
        "Les outils optionnels Interroger mes notes et Assistant IA s'appuient sur l'API locale LanguageModel de Chrome (Gemini Nano). Tout s'exécute sur votre machine, sans clé API ni envoi vers des serveurs externes.",
      priv_s3_h: "3. Icônes des sites enregistrés",
      priv_s3_p:
        "Lorsque vous enregistrez une page, Noty récupère directement l'icône de l'onglet Chrome. À défaut, Noty peut charger le favicon public via DuckDuckGo, le service Google ou /favicon.ico du site. Seul le nom de domaine du lien est demandé ; aucune note ni historique n'est transmis.",
      priv_s4_h: "4. Explication des permissions",
      priv_s4_p: "Noty demande uniquement les autorisations strictement nécessaires :",
      perm_storage: "Enregistre vos notes, liens, dossiers et réglages localement dans Chrome.",
      perm_sidepanel: "Affiche Noty dans le panneau latéral de Chrome à côté de vos onglets.",
      perm_activetab: "Lit l'URL, le titre et l'icône de l'onglet actif uniquement lorsque vous enregistrez une page ou filtrez le site.",
      perm_context: "Ajoute les actions de clic droit pour enregistrer une page, un lien ou une citation.",
      perm_notif: "Affiche une brève confirmation lors d'un enregistrement par raccourci ou clic droit.",
      perm_tabs: "Demandée uniquement si vous activez la mise à jour automatique du site actif lors du changement d'onglet.",
      perm_opt_badge: "Optionnel",
      priv_s5_h: "5. Contrôle et portabilité",
      priv_s5_l1: "Exportez tout à tout moment en Markdown (.md) ou en sauvegarde JSON complète.",
      priv_s5_l2: "Supprimez des éléments, effacez tout dans les Paramètres ou désinstallez Noty pour tout retirer immédiatement.",
      priv_s6_h: "6. Contact",
      priv_s6_p: "Une question sur cette politique ? Écrivez-nous par e-mail ou ouvrez un ticket sur GitHub :",

      cl_kicker: "Notes de version",
      cl_h: "Nouveautés de Noty.",
      cl_sub: "Chaque mise à jour vise la vitesse, la finition visuelle et la confidentialité locale.",
      cl_v3_date: "Novembre 2026 · Dernière version",
      cl_v3_h: "Noty 3.0 · Panneau latéral & IA locale",
      cl_v3_lead:
        "Refonte complète pour le panneau latéral Chrome, checklists interactives, dossiers personnalisés, 6 langues et IA locale Gemini Nano.",
      cl_v3_g1: "Espace & Navigation",
      cl_v3_g1_1: "Mode Panneau latéral par défaut avec retour en 1 clic vers le Popup classique.",
      cl_v3_g1_2: "Mise en page adaptative qui passe sur 2 colonnes en panneau large.",
      cl_v3_g1_3: "Barres de progression des checklists directement sur l'accueil.",
      cl_v3_g1_4: "Capture intelligente des vraies icônes de sites sans permission supplémentaire.",
      cl_v3_g2: "IA locale intégrée dans Chrome",
      cl_v3_g2_1: "Chat Interroger mes notes avec contexte multi-tours via Gemini Nano local.",
      cl_v3_g2_2: "Assistant IA dans l'éditeur : Résumer, Corriger et Créer une checklist.",
      cl_v3_g2_3: "Sources cliquables menant directement à la note ou au lien correspondant.",
      cl_v3_g3: "Design tactile soigné",
      cl_v3_g3_1: "Mode clair net et mode sombre charbon neutre sans flash blanc.",
      cl_v3_g3_2: "Polices hors ligne Plus Jakarta Sans + Cairo (RTL) et icônes 24px sur mesure.",
      cl_v3_g3_3: "Dossiers colorés, pastilles épurées et micro-animations fluides à 60fps.",
      cl_v3_g4: "Langues & Portabilité",
      cl_v3_g4_1: "Interface complète en 6 langues dont le français et l'arabe RTL.",
      cl_v3_g4_2: "Export propre Markdown & JSON et import des favoris HTML Chrome.",
      cl_v2_date: "Juin 2025",
      cl_v2_h: "Noty 2.3 · Stockage plus rapide",
      cl_v2_lead:
        "Amélioration de la stabilité hors ligne, capture de citations par clic droit et démarrage accéléré.",
      cl_v2_1: "Ressources locales pour un chargement instantané sans internet.",
      cl_v2_2: "Clic droit Enregistrer la sélection en note avec lien source automatique.",
      cl_v2_3: "Raccourcis clavier Alt+S et Alt+N avec notification de confirmation.",

      sup_kicker: "Aide & Contact",
      sup_h: "Comment pouvons-nous aider ?",
      sup_sub:
        "Guides rapides pour le panneau latéral, les raccourcis clavier et l'IA intégrée de Chrome, plus un contact direct.",
      sup_g1_h: "Basculer Panneau latéral & Popup",
      sup_g1_p:
        "Ouvrez les Paramètres de Noty puis choisissez Panneau latéral (reste ouvert à côté de vos onglets) ou Popup classique. Le changement est immédiat.",
      sup_g2_h: "Raccourcis clavier",
      sup_g2_p:
        "Alt+S enregistre l'onglet actif, Alt+N crée une note, Ctrl+Shift+S ouvre Noty et / lance la recherche. Personnalisez-les dans chrome://extensions/shortcuts.",
      sup_g3_h: "Activer l'IA intégrée de Chrome",
      sup_g3_p:
        "Interroger mes notes utilise Gemini Nano intégré sur Chrome bureau (v138+). Consultez Paramètres -> IA locale pour vérifier l'état du modèle.",
      sup_g4_h: "Sauvegarde & Import",
      sup_g4_p:
        "Allez dans Paramètres -> Données pour exporter votre espace en JSON ou Markdown (.md), ou importer un fichier HTML de favoris Chrome.",
      sup_contact_h: "Support direct",
      sup_contact_p:
        "Un bug, une suggestion ou besoin d'aide ? Contactez-nous directement.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "Signalez un bug, proposez une idée ou suivez les prochaines mises à jour sur le dépôt officiel.",
      sup_gh_btn: "Ouvrir GitHub Issues",
      sup_mail_h: "E-mail direct",
      sup_mail_p:
        "Vous préférez écrire par e-mail ? Envoyez un message ou copiez l'adresse en un clic.",
      sup_mail_send: "Envoyer un e-mail",
      sup_mail_copy: "Copier l'e-mail",
      sup_mail_copied: "Copié !",

      nf_h: "Page introuvable.",
      nf_p: "Le lien suivi a peut-être changé. Revenez à l'accueil Noty ou ouvrez le Support.",
      nf_home: "Retour à l'accueil",
    },

    pt: {
      nav_features: "Recursos",
      nav_how: "Como funciona",
      nav_ai: "IA local",
      nav_changelog: "Novidades",
      nav_support: "Suporte",
      nav_privacy: "Privacidade",
      nav_add_chrome: "Adicionar ao Chrome",
      nav_menu: "Menu",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      hero_title_1: "Notas e links ao lado das suas abas.",
      hero_title_2: "Mantenha o foco. Mantenha a privacidade.",
      hero_sub:
        "Um espaço rápido e offline no Painel Lateral do Chrome. Salve páginas em um clique, conclua tarefas, organize com pastas coloridas e consulte suas notas em privado.",
      hero_cta_primary: "Adicionar ao Chrome · Grátis",
      hero_cta_secondary: "Novidades da v3.0",
      hero_clip_kicker: "Recorte rápido",
      hero_clip_title: "Trecho salvo como nota",
      hero_clip_sub: "Fonte: developer.mozilla.org",
      hero_progress_title: "Checklist de lançamento",
      hero_progress_done: "concluídas",
      hero_folders_sub: "Organizadas por cor",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "IA 100% no dispositivo",
      hero_ai_sub: "Sem chave API · Zero nuvem",
      hero_article_h: "Referência CSS Layout & Grid",
      hero_article_p1: "Interfaces modernas usam ",
      hero_article_hl: "CSS container queries e propriedades lógicas",
      hero_article_p2: " para ficar nítidas em qualquer largura.",
      hero_clip_hint: "Selecione um trecho e salve com o link original",
      hero_clip_btn: "Salvar trecho",
      hero_clip_saved: "Salvo!",

      demo_ask: "Perguntar",
      demo_all: "Tudo",
      demo_notes: "Notas",
      demo_links: "Links",
      demo_search: "Buscar notas e links...",
      demo_items_count: "itens",
      demo_this_site: "Este site (1)",
      demo_all_folders: "Todas pastas",
      demo_note1_title: "Checklist de Lançamento",
      demo_task_1: "Finalizar ícones da Chrome Store",
      demo_task_2: "Testar layout árabe RTL",
      demo_task_3: "Publicar Noty v3.0.0",
      demo_tasks_unit: "tarefas",
      demo_link1_title: "Guia JavaScript MDN",
      demo_note2_title: "Notas de Design System",
      demo_note3_title: "Trecho salvo · CSS Layout",
      demo_save_page: "Salvar página",
      demo_saved_page: "Página salva",
      demo_new_note: "Nova nota",
      demo_ask_title: "Perguntar às notas",
      demo_ask_q1: "Tarefas abertas?",
      demo_ask_q2: "Links salvos?",
      demo_ask_a1:
        "Falta 1 tarefa aberta na sua checklist: Publicar Noty v3.0.0.",
      demo_ask_a1_all:
        "Todas as tarefas da Checklist de Lançamento foram concluídas (3/3).",
      demo_ask_a2:
        "Você salvou Guia JavaScript MDN de developer.mozilla.org em Docs.",
      demo_theme_tip: "Alternar Claro / Escuro fosco",
      folder_work: "Trabalho",
      folder_docs: "Docs",
      folder_study: "Estudo",
      folder_tools: "Ferram.",

      bento_h1: "Tudo o que você precisa, ",
      bento_h2: "bem onde você navega.",
      bento_p:
        "Sem abas extras, sem contas obrigatórias. Capture links, notas e tarefas sem perder o ritmo.",
      bento_1_h: "Captura em 1 clique e filtro do site",
      bento_1_p:
        "Salve qualquer aba na hora, carregue o ícone real do site automaticamente e filtre notas para o site aberto agora.",
      bento_1_saved: "Salvo",
      bento_1_quote: "Botão direito -> Salvar seleção como nota",
      bento_1_source: "Fonte",
      bento_1_site_pill: "Este site (3)",
      bento_1_site_hint: "Contexto imediato da aba ativa",
      bento_2_h: "Notas visuais e checklists",
      bento_2_p:
        "Digite - [ ] para criar tarefas interativas, adicione cores e acompanhe o progresso direto na tela inicial.",
      bento_2_task1: "Revisar links de pesquisa",
      bento_2_task2: "Enviar apresentação final",
      bento_2_task3: "Exportar backup em Markdown",
      bento_3_h: "Pastas coloridas e #tags",
      bento_3_p:
        "Classifique links automaticamente em Leitura, Vídeos, Ferramentas e Referência ou crie suas pastas.",

      how_h: "Como funciona",
      how_p: "Zero configuração. Funciona no instante em que você instala.",
      how_tab_sp: "Painel Lateral",
      how_tab_pop: "Popup Clássico",
      how_sp_1_h: "Abra ao lado de qualquer site",
      how_sp_1_p:
        "Clique no ícone do Noty para fixá-lo no Painel Lateral do Chrome e manter suas notas visíveis ao trocar de aba.",
      how_sp_2_h: "Salve abas, trechos e tarefas",
      how_sp_2_p:
        "Salve a página ativa em um clique, clique com o botão direito para capturar trechos com link de origem ou crie uma lista.",
      how_sp_3_h: "Pesquise ou pergunte às notas",
      how_sp_3_p:
        "Filtre por pasta, #tag ou site atual, ou abra Perguntar às notas offline.",
      how_pop_1_h: "Popup compacto na barra",
      how_pop_1_p:
        "Mude para Popup Clássico nas Configurações quando preferir uma janela rápida de 400x600.",
      how_pop_2_h: "Mesma agilidade nos dois modos",
      how_pop_2_p:
        "Todos os atalhos, pastas coloridas, barras de progresso e recortes funcionam igual em ambos os modos.",
      how_pop_3_h: "Alterne com um clique",
      how_pop_3_p:
        "Troque entre Painel Lateral e Popup Clássico sempre que quiser sem perder nada.",
      shortcuts_label: "Atalhos de teclado integrados",
      shortcut_open: "Abrir Noty",
      shortcut_save: "Salvar aba",
      shortcut_note: "Nova nota",
      shortcut_search: "Buscar",

      ai_kicker: "IA integrada do Chrome",
      ai_h1: "Pergunte às suas notas.",
      ai_h2: "Zero nuvem. Zero chaves.",
      ai_p:
        "Alimentado diretamente pelo modelo Gemini Nano integrado no Chrome. Resuma notas, revise textos, transforme em checklist ou converse com suas notas totalmente offline.",
      ai_li_1: "100% grátis no Chrome desktop compatível",
      ai_li_2: "Suas notas nunca saem do seu computador",
      ai_li_3: "Fontes clicáveis abrem diretamente a nota original",
      ai_tab_1: "Tarefas abertas",
      ai_tab_2: "Resumir nota",
      ai_tab_3: "Links recentes",
      ai_q_1: "Liste minhas tarefas abertas",
      ai_a_1:
        "Você tem 1 tarefa aberta na checklist de lançamento:\n• Publicar Noty v3.0.0 na Chrome Web Store",
      ai_s_1: "Checklist de Lançamento",
      ai_q_2: "Resuma minhas Notas de Design System",
      ai_a_2:
        "Pontos principais: azul cobalto sólido (#2454FF), modo escuro carvão fosco, fontes locais Plus Jakarta Sans + Cairo e ícones 24px nítidos.",
      ai_s_2: "Notas de Design System",
      ai_q_3: "Quais links salvei recentemente?",
      ai_a_3:
        "Você salvou Guia JavaScript MDN (developer.mozilla.org) em Docs e Repositório Noty (github.com) em Ferramentas.",
      ai_s_3: "Guia JavaScript MDN",
      ai_input_placeholder: "Pergunte às suas notas...",

      grid_h_pre: "Feito para foco, em ",
      grid_h_post: " idiomas.",
      grid_p:
        "English, Español, Bahasa Indonesia, Français, Português e العربية (RTL completo).",
      feat_1_h: "Painel Lateral & Popup",
      feat_1_p:
        "Mantenha notas abertas enquanto navega ou use o Popup Clássico quando preferir.",
      feat_2_h: "Sem Cadastro & Privado",
      feat_2_p:
        "Sem contas, sem rastreadores, sem servidores externos. Tudo fica no Chrome.",
      feat_3_h: "100% Pronto Offline",
      feat_3_p:
        "Fontes, ícones, notas e checklists abrem na hora mesmo sem internet.",
      feat_4_h: "Exportar JSON & Markdown",
      feat_4_p:
        "Suas notas nunca ficam presas. Baixe backups .md ou JSON completos quando quiser.",
      feat_5_h: "Importar Favoritos",
      feat_5_p:
        "Traga seu arquivo HTML de favoritos do Chrome e organize tudo em pastas.",
      feat_6_h: "Claro Limpo & Escuro Fosco",
      feat_6_p:
        "Tema claro nítido e modo escuro carvão neutro sem flash branco.",

      faq_h1: "Dúvidas, ",
      faq_h2: "respondidas.",
      faq_1_q: "O Noty é totalmente gratuito?",
      faq_1_a:
        "Sim. O Noty é 100% grátis, sem assinaturas, sem recursos bloqueados e sem cadastro.",
      faq_2_q: "Onde minhas notas e links ficam salvos?",
      faq_2_a:
        "Todas as notas, links, pastas e preferências ficam salvas localmente no Chrome via chrome.storage.local. Você pode exportar tudo em JSON ou Markdown quando quiser.",
      faq_3_q: "Como funciona a IA local integrada do Chrome?",
      faq_3_a:
        "O Noty usa diretamente o modelo local LanguageModel (Gemini Nano) do Chrome desktop. Todo processamento ocorre no seu computador sem chaves API e sem nuvem.",
      faq_4_q: "Posso voltar para a janela Popup clássica?",
      faq_4_a:
        "Sim. Abra as Configurações no Noty e alterne entre Painel Lateral e Popup Clássico em um clique.",

      cta_h: "Seu navegador, enfim organizado.",
      cta_p: "Grátis para sempre. Sem cadastro. Pronto em 2 segundos.",
      cta_privacy: "Ler Política de Privacidade",

      priv_kicker: "Política de Privacidade",
      priv_h: "Privado por padrão. Local de verdade.",
      priv_sub:
        "O Noty é local-first. Suas notas, checklists, pastas e links pertencem apenas a você e ficam dentro do seu Chrome.",
      priv_updated: "Atualizado em novembro de 2026 · Válido para Noty v3.0.0 e posteriores",
      priv_hl_1_t: "Zero rastreamento",
      priv_hl_1_p: "Sem analytics, telemetria, anúncios ou rastreadores.",
      priv_hl_2_t: "Armazenamento local",
      priv_hl_2_p: "Salvo somente no seu dispositivo via armazenamento do Chrome.",
      priv_hl_3_t: "IA no dispositivo",
      priv_hl_3_p: "Roda localmente com Chrome Gemini Nano. Zero nuvem.",
      priv_hl_4_t: "Zero contas",
      priv_hl_4_p: "Não existem cadastros, logins ou servidores externos do Noty.",
      priv_s1_h: "1. O que o Noty armazena",
      priv_s1_p: "O Noty guarda apenas o conteúdo que você cria ou salva voluntariamente:",
      priv_s1_l1: "Notas, checklists, títulos, cores e #tags escritos por você.",
      priv_s1_l2: "URLs, títulos e favicons das páginas que você escolhe salvar ou recortar.",
      priv_s1_l3: "Pastas personalizadas e preferências (tema, idioma, Painel Lateral ou Popup).",
      priv_s1_p2:
        "Tudo fica salvo localmente no seu dispositivo com chrome.storage.local. O Noty não mantém servidores remotos e nunca envia seus dados para fora.",
      priv_s2_h: "2. IA local integrada do Chrome",
      priv_s2_p:
        "Recursos opcionais como Perguntar às notas e Assistente de IA usam a API local LanguageModel do Chrome (Gemini Nano). Todo processamento acontece no seu dispositivo, sem chave API nem envio para servidores externos.",
      priv_s3_h: "3. Favicons de sites",
      priv_s3_p:
        "Ao salvar uma página, o Noty usa o favicon da aba ativa direto do Chrome. Se não houver ícone salvo, pode buscar o favicon público via DuckDuckGo, serviço do Google ou /favicon.ico do site. Apenas o domínio do link é solicitado; nenhum texto de nota ou histórico é enviado.",
      priv_s4_h: "4. Permissões explicadas",
      priv_s4_p: "O Noty solicita apenas as permissões mínimas necessárias:",
      perm_storage: "Salva suas notas, links, pastas e ajustes localmente no Chrome.",
      perm_sidepanel: "Abre o Noty no Painel Lateral do Chrome ao lado das suas abas.",
      perm_activetab: "Lê URL, título e ícone da aba atual somente quando você salva uma página ou filtra o site ativo.",
      perm_context: "Adiciona opções no menu de contexto para salvar página, link ou texto selecionado.",
      perm_notif: "Exibe confirmações rápidas ao salvar via atalhos ou botão direito.",
      perm_tabs: "Solicitada apenas se você ativar a atualização automática do site ativo ao trocar de aba.",
      perm_opt_badge: "Opcional",
      priv_s5_h: "5. Seu controle e portabilidade",
      priv_s5_l1: "Exporte tudo a qualquer momento em Markdown (.md) ou backup JSON completo.",
      priv_s5_l2: "Apague itens individuais, limpe todos os dados nas Configurações ou desinstale o Noty para remover os dados locais.",
      priv_s6_h: "6. Contato",
      priv_s6_p: "Dúvidas sobre esta política? Fale por e-mail ou abra uma issue no GitHub:",

      cl_kicker: "Notas de Versão",
      cl_h: "Novidades do Noty.",
      cl_sub: "Cada atualização focada em velocidade, acabamento visual e privacidade local.",
      cl_v3_date: "Novembro de 2026 · Mais recente",
      cl_v3_h: "Noty 3.0 · Painel Lateral e IA Local",
      cl_v3_lead:
        "Redesign completo para o Painel Lateral do Chrome, checklists interativas, pastas personalizadas, 6 idiomas e IA local Gemini Nano.",
      cl_v3_g1: "Espaço & Navegação",
      cl_v3_g1_1: "Modo Painel Lateral padrão com troca em 1 clique para Popup Clássico.",
      cl_v3_g1_2: "Layout responsivo que expande para 2 colunas em painéis largos.",
      cl_v3_g1_3: "Barras de progresso de checklist direto nos cartões da tela inicial.",
      cl_v3_g1_4: "Captura inteligente de favicons reais sem permissões extras.",
      cl_v3_g2: "IA Local Integrada do Chrome",
      cl_v3_g2_1: "Chat Perguntar às notas com contexto multi-turnos usando Gemini Nano local.",
      cl_v3_g2_2: "Assistente de IA no editor: Resumir, Revisar e Virar Checklist.",
      cl_v3_g2_3: "Fontes clicáveis que abrem imediatamente a nota ou link citado.",
      cl_v3_g3: "Visual Tátil Aprimorado",
      cl_v3_g3_1: "Modo claro limpo e modo escuro carvão fosco sem flash branco.",
      cl_v3_g3_2: "Fontes offline Plus Jakarta Sans + Cairo (RTL) e ícones 24px sob medida.",
      cl_v3_g3_3: "Pastas coloridas, etiquetas limpas e micro-animações a 60fps.",
      cl_v3_g4: "Idiomas & Backup",
      cl_v3_g4_1: "Localização completa em 6 idiomas incluindo Português e Árabe RTL.",
      cl_v3_g4_2: "Exportação limpa em Markdown e JSON e importação de favoritos HTML.",
      cl_v2_date: "Junho de 2025",
      cl_v2_h: "Noty 2.3 · Armazenamento mais rápido",
      cl_v2_lead:
        "Foco em estabilidade offline, recorte de trechos com botão direito e abertura mais rápida.",
      cl_v2_1: "Recursos locais para abertura instantânea sem internet.",
      cl_v2_2: "Botão direito Salvar seleção como nota com URL original automática.",
      cl_v2_3: "Atalhos Alt+S e Alt+N com notificação de confirmação.",

      sup_kicker: "Ajuda & Contato",
      sup_h: "Como podemos ajudar?",
      sup_sub:
        "Guias rápidos para Painel Lateral, atalhos de teclado e IA integrada do Chrome, além de suporte direto.",
      sup_g1_h: "Alternar Painel Lateral & Popup",
      sup_g1_p:
        "Abra Configurações no Noty e escolha Painel Lateral (fica aberto ao lado das abas) ou Popup Clássico. A troca vale na hora.",
      sup_g2_h: "Atalhos de teclado",
      sup_g2_p:
        "Use Alt+S para salvar a aba atual, Alt+N para nova nota, Ctrl+Shift+S para abrir o Noty e / para buscar. Personalize em chrome://extensions/shortcuts.",
      sup_g3_h: "Ativar a IA integrada do Chrome",
      sup_g3_p:
        "Perguntar às notas usa o Gemini Nano integrado no Chrome desktop (v138+). Abra Configurações -> IA no Dispositivo para verificar o modelo.",
      sup_g4_h: "Backup & Importação",
      sup_g4_p:
        "Vá em Configurações -> Dados para exportar tudo em JSON ou Markdown (.md), ou importar seu arquivo HTML de favoritos do Chrome.",
      sup_contact_h: "Suporte Direto",
      sup_contact_p:
        "Encontrou um bug, tem uma sugestão ou precisa de ajuda? Fale conosco diretamente.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "Reporte bugs, sugira recursos ou acompanhe novidades no repositório oficial do Noty.",
      sup_gh_btn: "Abrir GitHub Issues",
      sup_mail_h: "E-mail Direto",
      sup_mail_p:
        "Prefere conversar por e-mail? Envie uma mensagem ou copie o endereço em um clique.",
      sup_mail_send: "Enviar e-mail",
      sup_mail_copy: "Copiar e-mail",
      sup_mail_copied: "Copiado!",

      nf_h: "Página não encontrada.",
      nf_p: "O link pode ter mudado. Volte para a página inicial do Noty ou acesse o Suporte.",
      nf_home: "Voltar ao Início",
    },

    ar: {
      nav_features: "المزايا",
      nav_how: "كيف يعمل",
      nav_ai: "الذكاء المحلي",
      nav_changelog: "التحديثات",
      nav_support: "الدعم",
      nav_privacy: "الخصوصية",
      nav_add_chrome: "إضافة إلى Chrome",
      nav_menu: "القائمة",
      footer_rights: "© 2026 Noty",
      footer_github: "GitHub",

      hero_title_1: "ملاحظاتك وروابطك بجانب تبويباتك.",
      hero_title_2: "بتركيز كامل وخصوصية تامة.",
      hero_sub:
        "مساحة عمل سريعة وبدون إنترنت في اللوحة الجانبية لمتصفح Chrome. احفظ الصفحات بنقرة واحدة، أنجز قوائم المهام، نظّمها بمجلدات ملونة، واسأل ملاحظاتك بخصوصية.",
      hero_cta_primary: "إضافة إلى Chrome · مجاناً",
      hero_cta_secondary: "جديد الإصدار v3.0",
      hero_clip_kicker: "حفظ بنقرة",
      hero_clip_title: "تم حفظ الاقتباس كملاحظة",
      hero_clip_sub: "المصدر: developer.mozilla.org",
      hero_progress_title: "قائمة الإطلاق",
      hero_progress_done: "مكتملة",
      hero_folders_sub: "تصنيف تلقائي وألوان واضحة",
      hero_ai_kicker: "Gemini Nano",
      hero_ai_title: "ذكاء اصطناعي محلي 100%",
      hero_ai_sub: "بدون مفتاح API · بدون سحابة",
      hero_article_h: "مرجع تخطيط الشبكة CSS Grid",
      hero_article_p1: "تستخدم الواجهات الحديثة ",
      hero_article_hl: "استعلامات الحاويات والخصائص المنطقية",
      hero_article_p2: " للبقاء واضحة بأي عرض شاشة.",
      hero_clip_hint: "حدّد أي نص واحفظه مع رابط المصدر",
      hero_clip_btn: "حفظ الاقتباس",
      hero_clip_saved: "تم الحفظ!",

      demo_ask: "اسأل",
      demo_all: "الكل",
      demo_notes: "ملاحظات",
      demo_links: "روابط",
      demo_search: "ابحث في الملاحظات والروابط...",
      demo_items_count: "عناصر",
      demo_this_site: "هذا الموقع (1)",
      demo_all_folders: "كل المجلدات",
      demo_note1_title: "قائمة إطلاق الإصدار",
      demo_task_1: "مراجعة أيقونات متجر Chrome",
      demo_task_2: "اختبار الواجهة العربية RTL",
      demo_task_3: "نشر Noty v3.0.0",
      demo_tasks_unit: "مهام",
      demo_link1_title: "دليل JavaScript على MDN",
      demo_note2_title: "ملاحظات نظام التصميم",
      demo_note3_title: "اقتباس محفوظ · CSS Layout",
      demo_save_page: "حفظ الصفحة",
      demo_saved_page: "تم الحفظ",
      demo_new_note: "ملاحظة جديدة",
      demo_ask_title: "اسأل ملاحظاتي",
      demo_ask_q1: "المهام المتبقية؟",
      demo_ask_q2: "الروابط المحفوظة؟",
      demo_ask_a1:
        "تبقّت لديك مهمة واحدة مفتوحة في قائمة الإطلاق: نشر Noty v3.0.0.",
      demo_ask_a1_all:
        "جميع المهام في قائمة إطلاق الإصدار مكتملة (3/3).",
      demo_ask_a2:
        "قمت بحفظ دليل JavaScript على MDN من developer.mozilla.org ضمن مجلد مستندات.",
      demo_theme_tip: "تبديل الفاتح / الداكن الفحمي",
      folder_work: "عمل",
      folder_docs: "مستندات",
      folder_study: "دراسة",
      folder_tools: "أدوات",

      bento_h1: "كل ما تحتاجه، ",
      bento_h2: "أثناء تصفحك مباشرة.",
      bento_p:
        "بدون تبويبات إضافية أو تسجيل حساب. احفظ الروابط والملاحظات والمهام دون تشتيت.",
      bento_1_h: "حفظ بنقرة واحدة وتصفية للموقع الحالي",
      bento_1_p:
        "احفظ أي صفحة فوراً مع جلب أيقونة الموقع الحقيقية تلقائياً، واعرض الملاحظات المرتبطة بالموقع الذي تتصفحه الآن.",
      bento_1_saved: "تم الحفظ",
      bento_1_quote: "زر الفأرة الأيمن -> حفظ النص المحدد كملاحظة",
      bento_1_source: "المصدر",
      bento_1_site_pill: "هذا الموقع (3)",
      bento_1_site_hint: "نتائج فورية للتبويب المفتوح",
      bento_2_h: "ملاحظات وقوائم مهام تفاعلية",
      bento_2_p:
        "اكتب - [ ] لإنشاء مهام قابلة للتحديد، أضف ألواناً مميزة، وتابع تقدمك من الشاشة الرئيسية.",
      bento_2_task1: "مراجعة روابط البحث",
      bento_2_task2: "إرسال العرض النهائي",
      bento_2_task3: "تصدير نسخة Markdown",
      bento_3_h: "مجلدات ملونة ووسوم #Tags",
      bento_3_p:
        "تصنيف تلقائي للروابط إلى قراءة وفيديو وأدوات ومراجع، مع إمكانية إنشاء مجلداتك الخاصة بثوانٍ.",

      how_h: "كيف يعمل",
      how_p: "بدون أي إعداد. يعمل فور التثبيت.",
      how_tab_sp: "اللوحة الجانبية",
      how_tab_pop: "النافذة المنبثقة",
      how_sp_1_h: "افتحه بجانب أي صفحة ويب",
      how_sp_1_p:
        "انقر على أيقونة Noty لتثبيته في اللوحة الجانبية لمتصفح Chrome وإبقاء ملاحظاتك ظاهرة أثناء التنقل بين التبويبات.",
      how_sp_2_h: "احفظ الصفحات والاقتباسات وأنجز المهام",
      how_sp_2_p:
        "احفظ الصفحة الحالية بنقرة، أو انقر بزر الفأرة الأيمن على أي نص لحفظه مع رابط مصدره، أو دوّن قائمة مهام سريعة.",
      how_sp_3_h: "ابحث أو اسأل ملاحظاتك بخصوصية",
      how_sp_3_p:
        "صفّ ملاحظاتك حسب المجلد أو الوسم أو الموقع الحالي، أو افتح اسأل ملاحظاتي بدون إنترنت.",
      how_pop_1_h: "نافذة منبثقة سريعة ومضغوطة",
      how_pop_1_p:
        "بدّل إلى النافذة المنبثقة الكلاسيكية من الإعدادات متى فضّلت نافذة 400x600 سريعة تُغلق عند النقر خارجها.",
      how_pop_2_h: "نفس السرعة والمزايا في الوضعين",
      how_pop_2_p:
        "جميع الاختصارات وألوان المجلدات وشرائط التقدم وحفظ الاقتباسات تعمل بالكفاءة نفسها في الوضعين.",
      how_pop_3_h: "التبديل بنقرة واحدة",
      how_pop_3_p:
        "انتقل بين اللوحة الجانبية والنافذة المنبثقة في أي وقت دون فقدان أي بيانات.",
      shortcuts_label: "اختصارات لوحة مفاتيح مدمجة",
      shortcut_open: "فتح Noty",
      shortcut_save: "حفظ التبويب",
      shortcut_note: "ملاحظة جديدة",
      shortcut_search: "بحث",

      ai_kicker: "ذكاء Chrome المدمج",
      ai_h1: "اسأل ملاحظاتك.",
      ai_h2: "بدون سحابة. بدون مفاتيح API.",
      ai_p:
        "يعمل مباشرة بنموذج Gemini Nano المدمج في Chrome. لخّص ملاحظاتك، دقّق المسودات، حوّل النص إلى قائمة مهام، أو اسأل مساحة عملك بالكامل محلياً.",
      ai_li_1: "مجاني 100% داخل متصفح Chrome المدعوم للحاسوب",
      ai_li_2: "ملاحظاتك لا تغادر جهازك أبداً",
      ai_li_3: "روابط المصادر القابلة للنقر تنقلك مباشرة للملاحظة",
      ai_tab_1: "المهام المفتوحة",
      ai_tab_2: "تلخيص ملاحظة",
      ai_tab_3: "أحدث الروابط",
      ai_q_1: "اعرض مهامي المفتوحة",
      ai_a_1:
        "لديك مهمة واحدة متبقية في قائمة الإطلاق:\n• نشر Noty v3.0.0 على متجر Chrome الإلكتروني",
      ai_s_1: "قائمة إطلاق الإصدار",
      ai_q_2: "لخّص ملاحظات نظام التصميم",
      ai_a_2:
        "النقاط الرئيسية: لون أزرق كوبالت (#2454FF)، وضع داكن فحمي مطفي، خطوط محلية Plus Jakarta Sans وCairo، وأيقونات 24px دقيقة.",
      ai_s_2: "ملاحظات نظام التصميم",
      ai_q_3: "ما الروابط التي حفظتها مؤخراً؟",
      ai_a_3:
        "حفظت مؤخراً دليل JavaScript على MDN (developer.mozilla.org) في مستندات ومستودع Noty (github.com) في أدوات.",
      ai_s_3: "دليل JavaScript على MDN",
      ai_input_placeholder: "اسأل ملاحظاتك...",

      grid_h_pre: "مصمم للتركيز، بـ ",
      grid_h_post: " لغات.",
      grid_p:
        "English وEspañol وBahasa Indonesia وFrançais وPortuguês والعربية بدعم RTL كامل.",
      feat_1_h: "اللوحة الجانبية والنافذة المنبثقة",
      feat_1_p:
        "أبقِ ملاحظاتك مفتوحة أثناء التصفح أو بدّل للنافذة المنبثقة الكلاسيكية متى شئت.",
      feat_2_h: "بدون تسجيل وخصوصية كاملة",
      feat_2_p:
        "لا حسابات ولا متتبعات ولا خوادم خارجية. كل شيء يبقى داخل Chrome.",
      feat_3_h: "جاهز 100% بدون إنترنت",
      feat_3_p:
        "الخطوط والأيقونات والملاحظات وقوائم المهام تعمل فوراً حتى دون اتصال.",
      feat_4_h: "تصدير JSON وMarkdown",
      feat_4_p:
        "بياناتك ملكك دائماً. صدّر نسخاً احتياطية نظيفة بصيغة .md أو JSON بأي وقت.",
      feat_5_h: "استيراد إشارات Chrome",
      feat_5_p:
        "استورد ملف الإشارات HTML من Chrome ورتّبه تلقائياً داخل مجلدات واضحة.",
      feat_6_h: "وضع فاتح نظيف وداكن فحمي",
      feat_6_p:
        "وضع فاتح أبيض نقي ووضع داكن فحمي محايد بدون أي وميض أبيض عند الفتح.",

      faq_h1: "أسئلة شائعة، ",
      faq_h2: "وإجابات واضحة.",
      faq_1_q: "هل Noty مجاني بالكامل؟",
      faq_1_a:
        "نعم. Noty مجاني 100% بدون اشتراكات أو قيود مدفوعة أو تسجيل حساب.",
      faq_2_q: "أين تُحفظ ملاحظاتي وروابطي؟",
      faq_2_a:
        "تُحفظ جميع الملاحظات والروابط والمجلدات والإعدادات محلياً على جهازك داخل Chrome عبر chrome.storage.local، ويمكنك تصديرها كـ JSON أو Markdown بأي وقت.",
      faq_3_q: "كيف يعمل الذكاء الاصطناعي المحلي المدمج في Chrome؟",
      faq_3_a:
        "يتصل Noty مباشرة بنموذج LanguageModel المحلي (Gemini Nano) داخل متصفح Chrome للحاسوب. تتم المعالجة على جهازك فقط بدون مفاتيح API أو إرسال للسحابة.",
      faq_4_q: "هل يمكنني العودة للنافذة المنبثقة الكلاسيكية؟",
      faq_4_a:
        "نعم. افتح الإعدادات داخل Noty وبدّل بين اللوحة الجانبية والنافذة المنبثقة بنقرة واحدة.",

      cta_h: "متصفحك، منظّم أخيراً.",
      cta_p: "مجاني للأبد. بدون حساب. جاهز خلال ثانيتين.",
      cta_privacy: "قراءة سياسة الخصوصية",

      priv_kicker: "سياسة الخصوصية",
      priv_h: "خصوصية مدمجة. وتخزين محلي افتراضياً.",
      priv_sub:
        "بُني Noty على مبدأ التخزين المحلي أولاً. ملاحظاتك وقوائمك ومجلداتك وروابطك ملك لك وحدك وتبقى داخل متصفح Chrome.",
      priv_updated: "آخر تحديث: نوفمبر 2026 · تسري على Noty v3.0.0 وما بعدها",
      priv_hl_1_t: "بدون تتبع",
      priv_hl_1_p: "لا تحليلات ولا إعلانات ولا أدوات تتبع خارجية.",
      priv_hl_2_t: "تخزين محلي",
      priv_hl_2_p: "تُحفظ بياناتك على جهازك فقط داخل تخزين Chrome.",
      priv_hl_3_t: "ذكاء محلي",
      priv_hl_3_p: "يعمل محلياً عبر Chrome Gemini Nano بدون أي سحابة.",
      priv_hl_4_t: "بدون حسابات",
      priv_hl_4_p: "لا يوجد تسجيل دخول أو خوادم خارجية خاصة بـ Noty.",
      priv_s1_h: "1. ما البيانات التي يخزّنها Noty",
      priv_s1_p: "لا يخزّن Noty إلا المحتوى الذي تنشئه أو تحفظه بنفسك:",
      priv_s1_l1: "الملاحظات وقوائم المهام والعناوين والألوان والوسوم التي تكتبها.",
      priv_s1_l2: "عناوين الصفحات وروابطها وأيقوناتها للروابط التي تختار حفظها أو اقتباسها.",
      priv_s1_l3: "المجلدات المخصصة وتفضيلات الواجهة (المظهر، اللغة، وضع اللوحة الجانبية أو المنبثقة).",
      priv_s1_p2:
        "تُخزَّن كل هذه البيانات محلياً على جهازك باستخدام chrome.storage.local. لا يشغّل Noty أي قواعد بيانات خارجية ولا يرفع بياناتك أبداً.",
      priv_s2_h: "2. الذكاء الاصطناعي المحلي المدمج في Chrome",
      priv_s2_p:
        "تعتمد المزايا الاختيارية مثل اسأل ملاحظاتي ومساعد الذكاء الاصطناعي على واجهة LanguageModel المحلية في Chrome (Gemini Nano). تتم المعالجة محلياً على جهازك دون مفاتيح API ودون إرسال محتوى ملاحظاتك لأي خادم خارجي.",
      priv_s3_h: "3. أيقونات المواقع المحفوظة",
      priv_s3_p:
        "عند حفظ صفحة، يلتقط Noty أيقونة التبويب مباشرة من Chrome. وإذا لم تتوفر، قد يجلب الأيقونة العامة للموقع من خدمة DuckDuckGo أو خدمة أيقونات Google أو ملف /favicon.ico للموقع نفسه. يُطلب اسم النطاق فقط ولا يُرسل أي نص ملاحظات أو سجل تصفح.",
      priv_s4_h: "4. شرح الأذونات",
      priv_s4_p: "يطلب Noty الحد الأدنى فقط من أذونات Chrome اللازمة لعمله:",
      perm_storage: "لحفظ ملاحظاتك وروابطك ومجلداتك وإعداداتك محلياً في Chrome.",
      perm_sidepanel: "لعرض Noty بسلاسة في اللوحة الجانبية لمتصفح Chrome.",
      perm_activetab: "لقراءة رابط التبويب الحالي وعنوانه وأيقونته فقط عند النقر لحفظ صفحة أو تصفية الموقع النشط.",
      perm_context: "لإضافة خيارات زر الفأرة الأيمن لحفظ صفحة أو رابط أو نص محدد.",
      perm_notif: "لعرض إشعار تأكيد سريع عند الحفظ عبر اختصارات لوحة المفاتيح أو القائمة.",
      perm_tabs: "يُطلب فقط إذا اخترت تفعيل التحديث التلقائي لسياق الموقع النشط عند التنقل بين التبويبات.",
      perm_opt_badge: "اختياري",
      priv_s5_h: "5. تحكمك الكامل ببياناتك",
      priv_s5_l1: "صدّر جميع ملاحظاتك وروابطك في أي وقت بصيغة Markdown (.md) أو نسخة JSON كاملة.",
      priv_s5_l2: "احذف عناصر فردية، أو امسح كل البيانات من الإعدادات، أو أزل الإضافة لمسح التخزين المحلي فوراً.",
      priv_s6_h: "6. التواصل",
      priv_s6_p: "لديك استفسار حول سياسة الخصوصية؟ تواصل معنا مباشرة عبر البريد الإلكتروني أو GitHub:",

      cl_kicker: "سجل التحديثات",
      cl_h: "جديد Noty.",
      cl_sub: "كل تحديث يركز على السرعة وجودة التصميم والخصوصية المحلية.",
      cl_v3_date: "نوفمبر 2026 · أحدث إصدار",
      cl_v3_h: "Noty 3.0 · اللوحة الجانبية والذكاء المحلي",
      cl_v3_lead:
        "إعادة تصميم شاملة للوحة الجانبية في Chrome مع قوائم مهام تفاعلية ومجلدات مخصصة و6 لغات وذكاء Gemini Nano المحلي.",
      cl_v3_g1: "مساحة العمل والتنقل",
      cl_v3_g1_1: "اللوحة الجانبية كوضع افتراضي مع تبديل بنقرة للنافذة المنبثقة الكلاسيكية.",
      cl_v3_g1_2: "تخطيط متجاوب يتوسع إلى عمودين عند توسيع اللوحة الجانبية.",
      cl_v3_g1_3: "أشرطة تقدم المهام مباشرة على بطاقات الشاشة الرئيسية.",
      cl_v3_g1_4: "جلب ذكي لأيقونات المواقع الحقيقية دون أذونات إضافية.",
      cl_v3_g2: "ذكاء Chrome المحلي المدمج",
      cl_v3_g2_1: "محادثة اسأل ملاحظاتي بذاكرة سياقية تعمل محلياً عبر Gemini Nano.",
      cl_v3_g2_2: "مساعد الذكاء داخل المحرر: تلخيص وتدقيق وتحويل إلى قائمة مهام.",
      cl_v3_g2_3: "مصادر قابلة للنقر تفتح الملاحظة أو الرابط المطابق مباشرة.",
      cl_v3_g3: "تصميم مصقول وهادئ",
      cl_v3_g3_1: "وضع فاتح نقي ووضع داكن فحمي محايد بدون وميض أبيض.",
      cl_v3_g3_2: "خطوط محلية مدمجة Plus Jakarta Sans وCairo وأيقونات 24px دقيقة.",
      cl_v3_g3_3: "مجلدات بألوان مخصصة وحركات سلسة بسرعة 60 إطاراً.",
      cl_v3_g4: "اللغات والنسخ الاحتياطي",
      cl_v3_g4_1: "دعم كامل لـ 6 لغات بما فيها العربية الكاملة من اليمين إلى اليسار.",
      cl_v3_g4_2: "تصدير Markdown وJSON واستيراد إشارات Chrome بصيغة HTML.",
      cl_v2_date: "يونيو 2025",
      cl_v2_h: "Noty 2.3 · تخزين أسرع واستقرار دون إنترنت",
      cl_v2_lead:
        "تحسين سرعة التشغيل المحلي وحفظ الاقتباسات بزر الفأرة الأيمن.",
      cl_v2_1: "ملفات محلية بالكامل لتشغيل فوري دون اتصال.",
      cl_v2_2: "حفظ النص المحدد كملاحظة مع رابط المصدر التلقائي.",
      cl_v2_3: "اختصارات Alt+S وAlt+N مع إشعارات تأكيد سريعة.",

      sup_kicker: "المساعدة والتواصل",
      sup_h: "كيف يمكننا مساعدتك؟",
      sup_sub:
        "أدلة سريعة للوحة الجانبية واختصارات لوحة المفاتيح وذكاء Chrome المحلي، بالإضافة إلى تواصل مباشر.",
      sup_g1_h: "التبديل بين اللوحة الجانبية والمنبثقة",
      sup_g1_p:
        "افتح الإعدادات داخل Noty واختر اللوحة الجانبية (تبقى مفتوحة بجانب تبويباتك) أو النافذة المنبثقة الكلاسيكية. يُطبّق التغيير فوراً.",
      sup_g2_h: "اختصارات لوحة المفاتيح",
      sup_g2_p:
        "استخدم Alt+S لحفظ التبويب الحالي، وAlt+N لملاحظة جديدة، وCtrl+Shift+S لفتح Noty، و/ للبحث السريع. يمكنك تخصيصها عبر chrome://extensions/shortcuts.",
      sup_g3_h: "تفعيل ذكاء Chrome المدمج",
      sup_g3_p:
        "تعمل ميزة اسأل ملاحظاتي بنموذج Gemini Nano المدمج في متصفح Chrome للحاسوب (v138+). افتح الإعدادات -> الذكاء المحلي للتحقق من جاهزية النموذج.",
      sup_g4_h: "النسخ الاحتياطي والاستيراد",
      sup_g4_p:
        "من الإعدادات -> البيانات يمكنك تصدير كل بياناتك بصيغة JSON أو Markdown (.md)، أو استيراد ملف إشارات Chrome HTML.",
      sup_contact_h: "الدعم المباشر",
      sup_contact_p:
        "واجهت مشكلة أو لديك اقتراح لميزة جديدة؟ تواصل معنا مباشرة.",
      sup_gh_h: "GitHub Issues",
      sup_gh_p:
        "أبلغ عن الأخطاء أو اقترح ميزات جديدة أو تابع التحديثات في مستودع Noty الرسمي.",
      sup_gh_btn: "فتح GitHub Issues",
      sup_mail_h: "البريد الإلكتروني المباشر",
      sup_mail_p:
        "تفضل المراسلة عبر البريد؟ أرسل رسالتك مباشرة أو انسخ البريد بنقرة واحدة.",
      sup_mail_send: "إرسال بريد",
      sup_mail_copy: "نسخ البريد",
      sup_mail_copied: "تم النسخ!",

      nf_h: "الصفحة غير موجودة.",
      nf_p: "قد يكون الرابط الذي فتحته قد نُقل. يمكنك العودة إلى الصفحة الرئيسية لـ Noty أو زيارة صفحة الدعم.",
      nf_home: "العودة للرئيسية",
    },
  };

  function normalizeLang(code) {
    if (!code) return null;
    const low = String(code).toLowerCase().trim();
    if (low === "pt_br" || low === "pt-br" || low === "pt") return "pt";
    if (low.startsWith("es")) return "es";
    if (low.startsWith("id") || low.startsWith("in")) return "id";
    if (low.startsWith("fr")) return "fr";
    if (low.startsWith("ar")) return "ar";
    if (low.startsWith("en")) return "en";
    return null;
  }

  function detectLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = normalizeLang(params.get("lang"));
      if (q) return q;
    } catch (_) {}
    try {
      const saved = normalizeLang(localStorage.getItem("notySiteLang"));
      if (saved) return saved;
    } catch (_) {}
    return "en";
  }

  let currentLang = detectLang();

  function getMeta(code) {
    return SUPPORTED.find((l) => l.code === code) || SUPPORTED[0];
  }

  function t(key) {
    const dict = MESSAGES[currentLang] || MESSAGES.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return MESSAGES.en[key] || key;
  }

  function applyDomTranslations() {
    const meta = getMeta(currentLang);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key) {
        el.setAttribute("title", t(key));
        el.setAttribute("aria-label", t(key));
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.textContent = meta.short;
    });

    document.querySelectorAll("[data-lang-opt]").forEach((btn) => {
      const isAct = btn.getAttribute("data-lang-opt") === currentLang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-checked", isAct ? "true" : "false");
    });

    document.dispatchEvent(
      new CustomEvent("noty:langchange", { detail: { lang: currentLang, dir: meta.dir } })
    );
  }

  function setLang(code, updateUrl) {
    const norm = normalizeLang(code) || "en";
    currentLang = norm;
    try {
      localStorage.setItem("notySiteLang", norm);
    } catch (_) {}
    if (updateUrl !== false) {
      try {
        const url = new URL(window.location.href);
        if (norm === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", norm);
        window.history.replaceState({}, "", url.toString());
      } catch (_) {}
    }
    applyDomTranslations();
  }

  window.NotyI18n = {
    SUPPORTED,
    t,
    getLang: () => currentLang,
    getDir: () => getMeta(currentLang).dir,
    setLang,
    apply: applyDomTranslations,
  };
})();
