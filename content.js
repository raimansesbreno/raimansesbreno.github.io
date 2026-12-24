/* =====================================================================
   EDIT THIS FILE TO CHANGE WHAT YOUR PORTFOLIO SAYS.
   You never need to touch index.html, style.css or script.js.

   Tips
   - Keep the quotes "..." around text, and the commas between items.
   - To hide something, set it to "" (empty text) or delete the line.
   - To add a project, copy one { ... }, block in `projects` and change it.
   ===================================================================== */

window.SITE = {
  /* ---------- About you ---------- */
  name: "Raiman Sesbreno",
  // Put *stars* around words to make them italic and colored.
  headline: "Custom web apps & automations that *streamline* your operations.", // the space between "apps" and "&" is a non-breaking one, so "&" never starts a line
  tagline:
    "I design and build tailored systems for inventory, purchasing, invoicing and events, replacing manual spreadsheets and paperwork with reliable tools your team can use every day.",
  availability: "", // e.g. "Available for new projects" shows a green badge at the top
  // The opening animation (plays once per visit, a few seconds long): it asks your visitor the
  // question, rolls through the answers crossing each one out, then answers with your promise and
  // your name. Keep the answers short (one to three words, up to four answers); *stars* in the
  // promise make that word lime and italic.
  intro: {
    question: "Still running your business on",
    pains: ["spreadsheets?", "paperwork?", "copy & paste?"],
    promise: "Let's *automate* it.",
  },
  yearsExperience: null, // e.g. 5  → shows "5+ Years of experience" in the About section
  photo: "images/me.jpg", // your photo in the About section (a portrait photo looks best)
  avatar: "images/avatar.jpg", // a small copy of your photo, shown beside your name (top bar and opening) instead of your initials; empty shows your initials

  // The screenshots floating in 3D under the headline: a big browser window in front, a second
  // window behind it and a phone. Wide screenshots work best for main and back, a tall one for phone.
  heroShots: {
    main: "images/hris/web/01-sign-in.webp",
    back: "images/inventory/01-sign-in.webp",
    phone: "images/block-screening/mobile/05-scanner-sign-in.webp",
  },
  // Little notes floating beside those screenshots. icon: mail | sheet | chat | plan | check
  // (delete a line to show fewer, or leave the list empty to hide them)
  heroNotes: [
    { icon: "mail", title: "Weekly report sent", text: "Automatically, every Monday" },
    { icon: "sheet", title: "Stock updated", text: "Synced to Google Sheets" },
  ],

  /* ---------- Contact ---------- */
  email: "atbusinessraiman@gmail.com", // shown under "Prefer email?" in the contact panel, with a Copy button
  // The contact form appears once this is set: paste your Google Apps Script web app link here
  // (it looks like "https://script.google.com/macros/s/…/exec"). How to get it: contact-form/SETUP.md
  contactFormUrl: "https://script.google.com/macros/s/AKfycbxgM3PKWn5NKosJFSUTLrpWXv-D-Hw3vgWegsc20fs5IEjw_qDdVEMKzuhGy0n8BbqU/exec",
  contactHeadline: "Let's make something *lovely* together.",
  contactText:
    "Tell me what's slowing your team down, and I'll get back to you with ideas and a rough plan.",
  // "What happens next", along the bottom of the contact panel. The cards follow the form: each one
  // lights up while the visitor fills in its part (fields: name | email | message), gets a check mark
  // once that part is done, and the card after them lights up when they press Send.
  // icon: user | chat | mail | plan
  contactSteps: [
    { icon: "user", title: "Introduce yourself", text: "Your name and the email address I should reply to.", fields: ["name", "email"] },
    { icon: "chat", title: "Share your idea", text: "A few lines about your goals and how your team works today.", fields: ["message"] },
    { icon: "mail", title: "Get a reply", text: "I'll email you questions and a rough plan, then we agree on scope, timeline and cost." },
  ],
  // Where else clients can find you: each one shows as its logo under your email in the contact panel
  // (GitHub, LinkedIn and Facebook also as links in the footer). Leave one "" to hide its logo.
  social: {
    github: "https://github.com/Raiman1024",
    linkedin: "https://www.linkedin.com/in/raiman-sesbre%C3%B1o-7a6833396", // your profile link
    facebook: "https://www.facebook.com/notsesbreno/", // your page or profile link
    whatsapp: "+63 993 238 8981", // your WhatsApp number with the country code (+63 for the Philippines): opens a chat with you
    viber: "+63 993 238 8981", // your Viber number with the country code
    wechat: "", // your WeChat ID, e.g. "raiman_dev"
    // Viber and WeChat open a small card with your number or ID and a Copy button. To also show your
    // QR code there, upload a picture of it to images/ and put its path here, e.g. "images/wechat-qr.png"
    viberQr: "",
    wechatQr: "",
  },

  /* ---------- About section ---------- */
  about: [
    "I'm a Computer Science graduate and freelancer working where technology meets creativity. I build custom web apps and automations for businesses, and I edit videos and create content for brands and creators.",
    "On the tech side, I turn slow, manual work into reliable tools your team can use every day. On the creative side, I edit videos that keep people watching, drawing on what I've learned creating content and streaming live to my own audience.",
    "Whichever you need, you can count on clear communication, regular updates and on-time delivery, with work that's polished, easy to use and ready to hand over.",
  ],
  // "Tools I love working with" in the About section, in groups: "Group name": [ its tools ].
  // They also scroll across the dark ribbon under the hero.
  skills: {
    "Code": [
      "Google Apps Script",
      "JavaScript",
      "HTML & CSS",
      "Google Sheets",
      "Google Drive",
      "Node.js",
      "SQL",
      "Chart.js",
      "three.js",
      "Git & GitHub",
    ],
    "Content, editing & streaming": [
      "CapCut",
      "Adobe Premiere Pro",
      "Canva",
      "OBS Studio",
      "Adobe Photoshop",
    ],
  },

  /* ---------- Services ----------
     icon: web | automation | data | support | mobile | design
     points → a short list of what's included (shown with check marks) */
  servicesIntro:
    "From planning to launch and ongoing support, I build practical, reliable tools that fit the way your team already works.",
  services: [
    {
      icon: "web",
      title: "Custom web applications",
      text: "Purpose-built systems for inventory, HR, events and record-keeping, designed around your existing processes and accessible from any browser.",
      points: [
        "Role-based access for every team member",
        "Works on desktop, tablet and phone",
        "Runs on Google Workspace, with no servers to maintain",
      ],
    },
    {
      icon: "automation",
      title: "Workflow automation",
      text: "Automated reports, notifications and data transfers that eliminate repetitive manual work and reduce costly errors.",
      points: [
        "Scheduled reports and reminders",
        "Automatic emails, invoices and documents",
        "Data kept in sync across Sheets, Drive and Gmail",
      ],
    },
    {
      icon: "data",
      title: "Dashboards & reporting",
      text: "Real-time dashboards that turn spreadsheet data into clear, actionable metrics, so you can track performance and decide with confidence.",
      points: [
        "Live KPIs, charts and status tracking",
        "Alerts for records that need attention",
        "Printable reports with Excel and CSV export",
      ],
    },
    {
      icon: "support",
      title: "Maintenance & support",
      text: "Ongoing improvements, fixes and new features for your existing systems, delivered with clear communication and documentation.",
      points: [
        "Bug fixes and performance improvements",
        "New features as your business grows",
        "Documentation and a smooth handover",
      ],
    },
  ],
  // the dark bar under the services (your photo, a question and a button). It's hidden now; to show
  // it again, put text back in servicesCta, for example:
  // "Not sure which service fits? Tell me about your workflow and I'll recommend the right approach."
  servicesCta: "",
  servicesCtaButton: "Discuss your project",

  // The words that circle the round lime seal beside the "Past projects" heading (it takes you down to
  // them). Up to about 40 letters; the ✦ marks are just decoration.
  workBadge: "proof, not promises ✦ see the work ✦",

  /* ---------- Projects ----------
     Fields (only title, category and summary are required):
       title, category, year, client, summary,
       image      → the picture on the project card, e.g. "images/inventory.png" (upload it into the images folder)
       gallery    → screenshots shown in the project popup, each { src: "images/…", caption: "What it shows" }
       mobileGallery → phone screenshots, the same way; with both lists the popup gets a Web / Mobile switch
       tags       → list of tools/technologies
       challenge  → what the client needed
       solution   → what you built
       results    → list of outcomes (numbers are great: time saved, errors reduced…)
       highlights → list of standout features (shown if you don't have results yet)
       live, code → links to the live project and/or source code
       featured   → true gives the project a large side-by-side card
  */
  projects: [
    {
      featured: true,
      title: "Inventory & Operations System",
      category: "Business System",
      year: "", // ✏️ e.g. "2025"
      client: "Trading & supply business",
      summary:
        "A web app that runs the daily paperwork of a trading business: stock, purchasing, client orders, deliveries, invoices, payables and collections, with no server to host and no database to install.",
      tags: ["Google Apps Script", "Google Sheets", "Google Drive", "JavaScript", "Chart.js", "HTML & CSS"],
      challenge:
        "Run every step of the business, from purchase requests and stock to deliveries, invoices and collections, in one place the whole team can open in a browser.",
      solution:
        "A single web app on Google Apps Script, with Google Sheets as the database and Google Drive for uploads and generated files. Each person sees only the modules they need: inventory with barcodes and serial numbers, supplier and client purchase orders, delivery receipts and sales invoices, payables and collections, and RMA and demo-unit tracking.",
      highlights: [
        "A dashboard that flags records needing attention by age: critical, urgent or follow-up",
        "Delivery receipts and sales invoices that print or export to Excel, with VAT and withholding tax",
        "Live stock per item with low and out-of-stock alerts, CODE128 barcodes and a scan log",
        "Role-based access: an admin gives each user their modules, plus a maintenance mode",
        "An archive engine that moves finished records out and keeps a CSV copy in Drive",
        "Responsive design with light and dark themes",
      ],
      live: "",
      code: "", // left empty: no "View code" button
      image: "images/inventory/01-sign-in.webp",
      gallery: [
        { src: "images/inventory/01-sign-in.webp", caption: "Sign-in page" },
        { src: "images/inventory/02-welcome.webp", caption: "Welcome screen while the dashboard loads" },
        { src: "images/inventory/03-dashboard.webp", caption: "Dashboard with quick actions and setup steps" },
        { src: "images/inventory/04-inventory-summary.webp", caption: "Inventory summary: normal, low and out-of-stock items" },
        { src: "images/inventory/05-stock-in.webp", caption: "Stock in: scan barcodes to log incoming items" },
        { src: "images/inventory/06-stock-out.webp", caption: "Stock out: scan items going out to clients" },
        { src: "images/inventory/07-item-database.webp", caption: "Item database: SKUs, barcodes and reorder limits" },
        { src: "images/inventory/08-client-database.webp", caption: "Client database" },
        { src: "images/inventory/09-supplier-database.webp", caption: "Supplier database" },
        { src: "images/inventory/10-supplier-purchase-requests.webp", caption: "Supplier purchase requests" },
        { src: "images/inventory/11-supplier-purchase-orders.webp", caption: "Supplier purchase orders" },
        { src: "images/inventory/12-collection-status.webp", caption: "Collection status: what clients still owe" },
        { src: "images/inventory/13-payables-status.webp", caption: "Payables status: what's due to suppliers" },
        { src: "images/inventory/14-sales-invoices.webp", caption: "Sales invoice files" },
        { src: "images/inventory/15-client-purchase-orders.webp", caption: "Client purchase orders" },
        { src: "images/inventory/16-client-po-status.webp", caption: "Client P.O. status tracking, from order to delivery" },
        { src: "images/inventory/17-delivery-receipts.webp", caption: "Delivery receipt files" },
        { src: "images/inventory/18-rma-monitoring.webp", caption: "RMA monitoring for returns and repairs" },
        { src: "images/inventory/19-demo-monitoring.webp", caption: "Demo units lent to clients" },
        { src: "images/inventory/20-access-management.webp", caption: "Access management: who can open which modules" },
      ],
    },
    {
      featured: true,
      title: "Block Screening Event App",
      category: "Event App",
      year: "2026",
      client: "Private movie screening",
      summary:
        "Registration, e-tickets and door check-in for a private movie screening, all in one Google Apps Script web app, plus a prize-draw race and an arcade mini-game for the night itself.",
      tags: ["Google Apps Script", "JavaScript", "Google Sheets", "Gmail", "three.js", "HTML Canvas"],
      challenge:
        "Take guest registrations, approve them, send tickets and check people in at the door, with organisers seeing every registration and check-in as it happens.",
      solution:
        "One web app link that opens four pages: a registration form for guests, a QR door scanner for staff phones, an admin console for organisers, and a mini-game. All four share one Google Sheet, so a registration appears on the admin page and at the door at once. Approving a guest emails their e-ticket automatically through Gmail.",
      highlights: [
        "Registration form with an animated intro, a live countdown, a trailer pop-up and company-ID photo upload",
        "E-tickets with a QR code, drawn in the browser so the phone, the email and the admin page all show the same ticket",
        "Door scanner that shows at a glance whether to let a guest in: approved, already checked in, pending or declined",
        "Admin console with live check-ins per door phone, approvals, a ticket gallery and CSV export",
        "A turtle-race prize draw for the big screen and a 3D arcade game (three.js) with live scores",
      ],
      live: "",
      code: "", // left empty: no "View code" button
      image: "images/block-screening/web/01-countdown.webp",
      gallery: [
        { src: "images/block-screening/web/01-countdown.webp", caption: "Registration page: a live countdown to when registration closes, with Register and Trailer buttons" },
        { src: "images/block-screening/web/02-intro.webp", caption: "Before it, opening the link plays an animated intro…" },
        { src: "images/block-screening/web/03-intro-logo.webp", caption: "…that ends on the movie's logo" },
        { src: "images/block-screening/web/04-privacy-notice.webp", caption: "Data privacy notice that guests accept before the form" },
        { src: "images/block-screening/web/05-registration-form.webp", caption: "Registration form with company ID upload" },
        { src: "images/block-screening/web/06-reservation-received.webp", caption: "Reservation received: the guest waits for approval" },
        { src: "images/block-screening/web/07-e-ticket.webp", caption: "Approved: the guest's e-ticket with a QR code, also sent by email" },
        { src: "images/block-screening/web/08-admin-sign-in.webp", caption: "Admin sign-in" },
        { src: "images/block-screening/web/09-admin-console.webp", caption: "Admin console: live check-ins from two door scanners, approvals and the guest list" },
        { src: "images/block-screening/web/10-turtle-race.webp", caption: "Turtle-race prize draw for the big screen" },
        { src: "images/block-screening/web/11-game-how-to-play.webp", caption: "Doom's Adventure arcade game: how to play" },
        { src: "images/block-screening/web/12-game-start.webp", caption: "Doom's Adventure, ready to start" },
      ],
      mobileGallery: [
        { src: "images/block-screening/mobile/01-countdown.webp", caption: "Registration page on a phone, with the live countdown" },
        { src: "images/block-screening/mobile/02-intro.webp", caption: "The animated intro…" },
        { src: "images/block-screening/mobile/03-intro-logo.webp", caption: "…ending on the movie's logo" },
        { src: "images/block-screening/mobile/04-registration-form.webp", caption: "Registration form, laid out for phones" },
        { src: "images/block-screening/mobile/05-scanner-sign-in.webp", caption: "Door scanner sign-in on the staff's phones" },
        { src: "images/block-screening/mobile/06-door-scanner.webp", caption: "Door scanner: scan a guest's QR code, or look them up by name, email or reservation number" },
        { src: "images/block-screening/mobile/07-game.webp", caption: "Doom's Adventure on a phone: swipe to hop across roads and dodge the cars" },
        { src: "images/block-screening/mobile/08-game-space.webp", caption: "At 3 km the game turns into a space shooter" },
      ],
    },
    {
      featured: true,
      title: "HRIS: HR & Payroll System",
      category: "HR System",
      year: "2026",
      client: "Employee & admin portal",
      summary:
        "Attendance, leave, overtime, incident reports and payroll in one web app, with separate views for employees and admins and layouts made for both computers and phones.",
      tags: ["Node.js", "Express", "SQLite", "JavaScript", "HTML & CSS", "ExcelJS"],
      challenge:
        "Bring time records, leave and overtime filings, incident reports and payslips together in one place, so HR reviews requests and prepares payroll from the same records employees see.",
      solution:
        "A Node.js and Express web app that keeps its data in a single SQLite file, so there's no separate database server to set up. Employees time in and out with a photo, file requests and sign their payslips online. Admins see who's in, late, absent or on leave, approve or decline filings, and prepare payroll from the attendance and approved overtime already in the system.",
      highlights: [
        "Photo Time In and Time Out, with a monthly summary and an attendance calendar",
        "Leave, overtime and incident reports filed online, each with its status and history",
        "Payslips for the 15th and 30th built from attendance, approved overtime and holidays, then signed online",
        "Automatic payroll that holds a payslip for HR when something is unsettled or the pay looks unusual",
        "13th month pay worked out from each employee's basic pay for the year",
        "Announcements with polls, events and holidays on a calendar, and posts employees acknowledge",
      ],
      live: "",
      code: "", // left empty: no "View code" button
      image: "images/hris/web/01-sign-in.webp",
      // (the people and amounts in these screenshots are made up)
      gallery: [
        { src: "images/hris/web/01-sign-in.webp", caption: "Sign-in page" },
        { src: "images/hris/web/02-admin-overview.webp", caption: "Admin overview: today's attendance and what's waiting for review" },
        { src: "images/hris/web/03-employees.webp", caption: "Employees: the day's time records, with an attendance download" },
        { src: "images/hris/web/04-payroll.webp", caption: "Payroll: payslips for the 15th and the 30th, awaiting signatures" },
        { src: "images/hris/web/05-leave-review.webp", caption: "Leave requests to approve or reject" },
        { src: "images/hris/web/06-overtime-review.webp", caption: "Overtime filings, beside that day's time in and out" },
        { src: "images/hris/web/07-incident-reports.webp", caption: "Incident reports to resolve or dismiss" },
        { src: "images/hris/web/08-announcement-calendar.webp", caption: "Announcement calendar with holidays and company news" },
        { src: "images/hris/web/09-employee-dashboard.webp", caption: "Employee dashboard: today's shift, next payday and pending filings" },
        { src: "images/hris/web/10-my-attendance.webp", caption: "My attendance: monthly summary and calendar" },
        { src: "images/hris/web/11-leave-filing.webp", caption: "Filing a leave request" },
        { src: "images/hris/web/12-my-payslips.webp", caption: "My payslips: take-home pay and what's left to sign" },
      ],
      mobileGallery: [
        { src: "images/hris/mobile/01-sign-in.webp", caption: "Sign-in on a phone" },
        { src: "images/hris/mobile/07-admin-overview.webp", caption: "Admin overview: who's in, late or on leave today" },
        { src: "images/hris/mobile/09-admin-employees.webp", caption: "Employees: who's in today, with each time in and out" },
        { src: "images/hris/mobile/10-admin-payroll.webp", caption: "Payroll: payslips prepared and awaiting signatures" },
        { src: "images/hris/mobile/08-leave-review.webp", caption: "Reviewing leave requests on a phone" },
        { src: "images/hris/mobile/11-overtime-review.webp", caption: "Overtime filings to review" },
        { src: "images/hris/mobile/12-incident-reports.webp", caption: "Incident reports to review" },
        { src: "images/hris/mobile/13-announcement-calendar.webp", caption: "Announcement calendar for admins" },
        { src: "images/hris/mobile/02-employee-dashboard.webp", caption: "Employee dashboard, laid out for phones" },
        { src: "images/hris/mobile/03-attendance-calendar.webp", caption: "Attendance calendar: each day's time in and out" },
        { src: "images/hris/mobile/04-leave-filing.webp", caption: "Filing a leave request" },
        { src: "images/hris/mobile/05-payslips.webp", caption: "Payslips and the next payday" },
        { src: "images/hris/mobile/06-announcements.webp", caption: "Announcements, events and holidays" },
      ],
    },
  ],

  /* ---------- Project spotlight ----------
     Product-launch style tours of your projects, right after "Past projects", one after another.
     Each { … } block below is one project's tour: its name over the app's own screens (they change
     as you scroll), its highlights in tiles, one big glowing word, its main screen with labelled
     points that light up one by one, and a strip of its screens to flip through.
     Delete a block to take that tour off the page, or the whole list to take them all off. */
  spotlight: [
  {
    project: "Inventory & Operations System", // the project it shows, exactly as titled above; its button opens that project's popup
    kicker: "Project spotlight",
    tagline: "Every item, *accounted for*.", // *stars* make words italic and lime
    // the big window at the start shows these screens one after another as visitors scroll
    screens: [
      "images/inventory/01-sign-in.webp",
      "images/inventory/02-welcome.webp",
      "images/inventory/03-dashboard.webp",
    ],
    facts: ["No server to host", "No database to install", "Opens in any browser"], // float in around the window
    highlightsTitle: "The daily paperwork, *handled*.",
    // wide: true makes a tile twice as wide. The screenshot shows its top left corner, or the part
    // around focus: { x, y } (in % across and down it). phone: true is for a phone screenshot.
    highlights: [
      { title: "Live stock, always", text: "Live stock per item, with low and out-of-stock alerts.", image: "images/inventory/04-inventory-summary.webp", wide: true },
      { title: "Scan it in, scan it out", text: "CODE128 barcodes, serial numbers and a scan log.", image: "images/inventory/05-stock-in.webp" },
      { title: "Orders, end to end", text: "Supplier requests and orders, and client P.O.s tracked from order to delivery.", image: "images/inventory/16-client-po-status.webp" },
      { title: "Paperwork that prints", text: "Delivery receipts and sales invoices that print or export to Excel, with VAT and withholding tax.", image: "images/inventory/17-delivery-receipts.webp" },
      { title: "Money in, money out", text: "What clients still owe, and what's due to suppliers.", image: "images/inventory/12-collection-status.webp" },
      { title: "The right modules for each person", text: "An admin gives each user their modules, plus a maintenance mode.", image: "images/inventory/20-access-management.webp", wide: true },
    ],
    chapter: "Dashboard", // the one big glowing word
    chapterText: "Every step of the business, in one place.",
    // the main screen, with points that light up one by one as visitors scroll, in this order. x and y
    // say where each point sits, in % of the picture's width and height from its top left corner.
    // Points in the top half of what shows get their label above the screen, the others below it.
    // crop: how much of the picture's height shows, from the top (0.55 = the top 55%).
    tour: {
      image: "images/inventory/03-dashboard.webp",
      crop: 0.55,
      label: "Dashboard", // small tag over the screen's corner
      points: [
        { x: 4, y: 10.5, title: "Modules by role", text: "Each person sees only the modules they need." },
        { x: 92, y: 1.4, title: "Light or dark", text: "A responsive design with light and dark themes." },
        { x: 13.4, y: 15.4, title: "Quick actions", text: "Stock in, stock out, client P.O.s and delivery receipts, a click away." },
        { x: 71, y: 33.5, title: "Counts at a glance", text: "Clients, suppliers, and every pending and completed order." },
        { x: 37, y: 22.6, title: "Setup steps", text: "Clients, suppliers and items first; requests, orders and deliveries follow." },
        { x: 79, y: 47.6, title: "Flags by age", text: "Records needing attention are flagged critical, urgent or follow-up." },
      ],
    },
    modulesLabel: "Every module", // the small label over the strip's title
    modulesTitle: "A module for *every job*.",
    // the strip of screens to flip through (computer screenshots); the line under each comes from the project's gallery above
    modules: [
      { label: "Inventory", src: "images/inventory/04-inventory-summary.webp" },
      { label: "Stock in", src: "images/inventory/05-stock-in.webp" },
      { label: "Stock out", src: "images/inventory/06-stock-out.webp" },
      { label: "Items", src: "images/inventory/07-item-database.webp" },
      { label: "Purchase requests", src: "images/inventory/10-supplier-purchase-requests.webp" },
      { label: "Purchase orders", src: "images/inventory/11-supplier-purchase-orders.webp" },
      { label: "Client P.O. status", src: "images/inventory/16-client-po-status.webp" },
      { label: "Delivery receipts", src: "images/inventory/17-delivery-receipts.webp" },
      { label: "Invoices", src: "images/inventory/14-sales-invoices.webp" },
      { label: "Collections", src: "images/inventory/12-collection-status.webp" },
      { label: "Payables", src: "images/inventory/13-payables-status.webp" },
      { label: "RMA", src: "images/inventory/18-rma-monitoring.webp" },
      { label: "Demo units", src: "images/inventory/19-demo-monitoring.webp" },
      { label: "Access", src: "images/inventory/20-access-management.webp" },
    ],
  },
  {
    project: "Block Screening Event App",
    kicker: "Project spotlight",
    tagline: "One link runs the *whole night*.",
    screens: [
      "images/block-screening/web/02-intro.webp",
      "images/block-screening/web/03-intro-logo.webp",
      "images/block-screening/web/01-countdown.webp",
    ],
    facts: ["One link, four pages", "E-tickets sent by Gmail", "Live check-ins at the door"],
    highlightsTitle: "From sign-up to *showtime*.",
    highlights: [
      { title: "A sign-up with a show", text: "An animated intro, a live countdown, a trailer pop-up and a company ID upload.", image: "images/block-screening/web/05-registration-form.webp", focus: { x: 50, y: 42 }, wide: true },
      { title: "Tickets with a QR code", text: "Drawn in the browser, so the phone, the email and the admin page show the same ticket.", image: "images/block-screening/web/07-e-ticket.webp", focus: { x: 50, y: 66 } },
      { title: "A scanner at every door", text: "Staff phones show at a glance: approved, already in, pending or declined.", image: "images/block-screening/mobile/06-door-scanner.webp", phone: true },
      { title: "Privacy, up front", text: "Guests accept a data privacy notice before they fill in the form.", image: "images/block-screening/web/04-privacy-notice.webp", focus: { x: 50, y: 40 } },
      { title: "A game for the wait", text: "A 3D arcade game built with three.js, with live scores.", image: "images/block-screening/mobile/07-game.webp", phone: true },
      { title: "A prize draw for the big screen", text: "A turtle race picks the winners from the checked-in guests.", image: "images/block-screening/web/10-turtle-race.webp", wide: true },
    ],
    chapter: "Showtime",
    chapterText: "On the night, every check-in shows up live.",
    tour: {
      image: "images/block-screening/web/09-admin-console.webp",
      crop: 0.91,
      label: "Admin console",
      points: [
        { x: 3.2, y: 80.8, title: "Approve or decline", text: "Approving a guest emails their e-ticket by itself." },
        { x: 77.3, y: 78, title: "Ticket sent", text: "Shows when each guest's ticket went out by email." },
        { x: 14.8, y: 34.6, title: "Both doors, live", text: "Each door phone's scans show up here as they happen." },
        { x: 92.1, y: 7.6, title: "Head count", text: "How many guests are in so far, as a number and a percentage." },
        { x: 71, y: 19, title: "Find any guest", text: "Look someone up by name, email, reservation number or company." },
        { x: 96.4, y: 71.5, title: "Export the list", text: "Download the guest list as a CSV file." },
      ],
    },
    modulesLabel: "Every page",
    modulesTitle: "Every screen, *start to finish*.",
    modules: [
      { label: "Countdown", src: "images/block-screening/web/01-countdown.webp" },
      { label: "Privacy notice", src: "images/block-screening/web/04-privacy-notice.webp" },
      { label: "Registration", src: "images/block-screening/web/05-registration-form.webp" },
      { label: "Awaiting approval", src: "images/block-screening/web/06-reservation-received.webp" },
      { label: "E-ticket", src: "images/block-screening/web/07-e-ticket.webp" },
      { label: "Admin sign-in", src: "images/block-screening/web/08-admin-sign-in.webp" },
      { label: "Admin console", src: "images/block-screening/web/09-admin-console.webp" },
      { label: "Turtle race", src: "images/block-screening/web/10-turtle-race.webp" },
      { label: "How to play", src: "images/block-screening/web/11-game-how-to-play.webp" },
      { label: "Arcade game", src: "images/block-screening/web/12-game-start.webp" },
    ],
  },
  {
    project: "HRIS: HR & Payroll System",
    kicker: "Project spotlight",
    tagline: "From time in to *payday*.",
    screens: [
      "images/hris/web/01-sign-in.webp",
      "images/hris/web/09-employee-dashboard.webp",
      "images/hris/web/02-admin-overview.webp",
    ],
    facts: ["Employee and admin views", "Made for phones too", "No separate database server"],
    highlightsTitle: "The whole workday, *on record*.",
    highlights: [
      { title: "The day at a glance", text: "Today's shift, the next payday, and what's still waiting for an answer.", image: "images/hris/web/09-employee-dashboard.webp", focus: { x: 42, y: 24 }, wide: true },
      { title: "Every day, accounted for", text: "Time in and time out for each day, on a calendar that fits in a pocket.", image: "images/hris/mobile/03-attendance-calendar.webp", phone: true },
      { title: "File it online", text: "Leave, overtime and incident reports, each with its status and history.", image: "images/hris/web/11-leave-filing.webp", focus: { x: 37, y: 62 } },
      { title: "Approve in a click", text: "Overtime filings sit beside that day's time in and out, ready to approve or decline.", image: "images/hris/web/06-overtime-review.webp", focus: { x: 80, y: 62 } },
      { title: "Payslips to sign online", text: "Employees see their take-home pay and sign each payslip from any device.", image: "images/hris/mobile/05-payslips.webp", phone: true },
      { title: "Payroll from real records", text: "Payslips for the 15th and 30th, built from attendance, approved overtime and holidays.", image: "images/hris/web/04-payroll.webp", focus: { x: 75, y: 45 }, wide: true },
    ],
    chapter: "Payday",
    chapterText: "Attendance, filings and pay, all from the same records.",
    tour: {
      image: "images/hris/web/02-admin-overview.webp",
      crop: 0.998,
      label: "Admin overview",
      points: [
        { x: 2.9, y: 38.6, title: "Every HR task", text: "Employees, payroll, leave, overtime, incidents and announcements in one menu." },
        { x: 41.3, y: 49.6, title: "Needs your review", text: "Requests waiting for a decision come first, one click away." },
        { x: 92.1, y: 4.2, title: "Notifications", text: "The bell counts what's new since the last look." },
        { x: 25.7, y: 84.7, title: "Absences", text: "Who's missing today, with the records behind it." },
        { x: 53.2, y: 65.5, title: "Who's in", text: "Today's arrivals, counted from each Time In." },
        { x: 77.5, y: 65.5, title: "Who's late", text: "Late arrivals are counted apart, ready to check." },
      ],
    },
    modulesLabel: "Every module",
    modulesTitle: "Two sides, *one system*.",
    modules: [
      { label: "Overview", src: "images/hris/web/02-admin-overview.webp" },
      { label: "Employees", src: "images/hris/web/03-employees.webp" },
      { label: "Payroll", src: "images/hris/web/04-payroll.webp" },
      { label: "Leave", src: "images/hris/web/05-leave-review.webp" },
      { label: "Overtime", src: "images/hris/web/06-overtime-review.webp" },
      { label: "Incidents", src: "images/hris/web/07-incident-reports.webp" },
      { label: "Announcements", src: "images/hris/web/08-announcement-calendar.webp" },
      { label: "My dashboard", src: "images/hris/web/09-employee-dashboard.webp" },
      { label: "My attendance", src: "images/hris/web/10-my-attendance.webp" },
      { label: "Leave filing", src: "images/hris/web/11-leave-filing.webp" },
      { label: "My payslips", src: "images/hris/web/12-my-payslips.webp" },
    ],
  },
  ],
};
