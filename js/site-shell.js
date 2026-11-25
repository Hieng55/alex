const pageName = document.body.dataset.page || "home";
const bookingUrl = "https://www.lldtek.org/salon/appt/VmtGZk1URXpNemc9";

const pageLinks = [
  ["home", "index.html", "Home"],
  ["about", "about.html", "About Us"],
  ["services", "services.html", "Services"],
  ["gallery", "gallery.html", "Gallery"],
  ["contact", "contact.html", "Contact Us"],
];

const headerTarget = document.querySelector("[data-site-header-slot]");
const footerTarget = document.querySelector("[data-site-footer-slot]");

if (headerTarget) {
  const navigation = pageLinks
    .map(([key, href, label]) => `<li><a class="nav-link${pageName === key ? " is-active" : ""}" href="${href}"${pageName === key ? ' aria-current="page"' : ""}>${label}</a></li>`)
    .join("");

  headerTarget.outerHTML = `
    <header class="site-header" data-header>
      <div class="header-shell">
        <a class="brand" href="index.html" aria-label="Alex Nails Hair & Spa — Home">
          <img class="brand-logo" src="image/logo-2-1.png" alt="Alex Nails Hair & Spa" width="1500" height="1500" />
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation" data-menu-toggle>
          <span></span><span></span><span></span>
        </button>
        <nav class="primary-navigation" id="primary-navigation" aria-label="Primary navigation" data-navigation>
          <ul class="nav-list">${navigation}</ul>
          <a class="booking-button booking-button--mobile" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">Book Appointment</a>
        </nav>
        <a class="booking-button booking-button--desktop" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">Book Appointment</a>
      </div>
    </header>`;
}

if (footerTarget) {
  const footerLinks = pageLinks.map(([, href, label]) => `<li><a href="${href}">${label}</a></li>`).join("");
  const mobileItems = [
    ["home", "index.html", "Home", '<path d="m3 10 9-7 9 7"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M9 21v-6h6v6"/>'],
    ["services", "services.html", "Services", '<circle cx="6" cy="7" r="3"/><path d="m8.7 8.3 11.6 6.4"/><circle cx="6" cy="17" r="3"/><path d="M8.7 15.7 20.3 9.3"/>'],
    ["gallery", "gallery.html", "Gallery", '<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-3.3-3.3a2.4 2.4 0 0 0-3.4 0L6 19"/><rect width="16" height="16" x="6" y="2" rx="2"/><circle cx="14" cy="8" r="2"/>'],
    ["contact", "contact.html", "Contact", '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'],
  ];
  const mobileLink = ([key, href, label, icon]) => `<a class="mobile-app-nav__item${pageName === key ? " is-active" : ""}" href="${href}"${pageName === key ? ' aria-current="page"' : ""}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg><span>${label}</span></a>`;

  footerTarget.outerHTML = `
    <footer class="site-footer">
      <div class="footer-shell">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="footer-brand__mark" href="index.html" aria-label="Alex Nails Hair & Spa — Home"><img src="image/logo-2-1.png" alt="Alex Nails Hair & Spa" width="1500" height="1500" loading="lazy" /></a>
            <p class="footer-brand__name">Alex Nails Hair &amp; Spa</p>
            <p class="footer-brand__copy">Thoughtful beauty care, polished details and a little time just for you in Alexandria, Virginia.</p>
            <div class="footer-social" aria-label="Alex Nails Hair & Spa social links">
              <a href="https://maps.google.com/?cid=1920010730972232752" target="_blank" rel="noopener noreferrer" aria-label="Find us on Google Maps"><img src="https://thesvg.org/icons/google-maps/default.svg" alt="" width="24" height="24" loading="lazy" /></a>
              <a href="https://www.facebook.com/alexnailshairspa" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook"><img src="https://thesvg.org/icons/facebook/default.svg" alt="" width="24" height="24" loading="lazy" /></a>
              <a href="https://www.instagram.com/alexnailshairspa/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><img src="https://thesvg.org/icons/instagram-badge/default.svg" alt="" width="24" height="24" loading="lazy" /></a>
            </div>
          </div>
          <nav class="footer-column" aria-label="Footer navigation"><p class="footer-heading">Explore</p><ul>${footerLinks}</ul></nav>
          <div class="footer-column"><p class="footer-heading">Visit Us</p><address><a href="https://maps.google.com/?cid=1920010730972232752" target="_blank" rel="noopener noreferrer">7770F Richmond Hwy Unit F<br />Alexandria, VA 22306</a></address><a href="tel:+17038883677">703-888-3677</a></div>
          <div class="footer-column"><p class="footer-heading">Business Hours</p><dl class="footer-hours"><div><dt>Mon—Sat</dt><dd>9 AM—8 PM</dd></div><div><dt>Sunday</dt><dd>10 AM—5 PM</dd></div></dl><a class="footer-booking" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">Book Appointment</a></div>
        </div>
        <div class="footer-bottom"><p class="footer-copyright"><span>&copy; 2026 Alex Nails Hair &amp; Spa. All rights reserved.</span><span class="footer-credit">Designed by <a href="https://tdtransactionsllc.com/" target="_blank" rel="noopener noreferrer"><strong>TD Transactions</strong></a>&nbsp;LLC · Developed by <a href="https://webs4v.vn/" target="_blank" rel="noopener noreferrer"><strong>Webs4V</strong></a></span></p><a href="#main-content">Back to top</a></div>
      </div>
    </footer>
    <nav class="mobile-app-nav" aria-label="Mobile app navigation">
      ${mobileLink(mobileItems[0])}${mobileLink(mobileItems[1])}
      <a class="mobile-app-nav__item mobile-app-nav__book" href="${bookingUrl}" target="_blank" rel="noopener noreferrer" aria-label="Book an appointment"><span class="mobile-app-nav__book-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg></span><span>Book</span></a>
      ${mobileLink(mobileItems[2])}${mobileLink(mobileItems[3])}
    </nav>`;
}
