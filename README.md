# lab5REGISTAN TRAVEL - CSIT248 Lab Work 5 laziza
====================================

FILES
  index.html            Part A - home page (hand-written CSS)
  booking.html          Part B - booking form (JavaScript)
  index-bootstrap.html  Part C - home page rebuilt with Bootstrap 5
  css/style.css         Shared stylesheet for index.html and booking.html
  css/bootstrap-brand.css  Small file with brand colours for the Bootstrap page
  js/main.js            Booking page JavaScript
  image                 which contain registan.jpg; old_tashkent.jpg; and ichan qala.jpg

THINGS TO TRY ON THE BOOKING PAGE
  - 3 travellers, Registan & Gur-e-Amir: "Total: 3 x 120 USD = 360 USD", no discount.
  - 5 travellers, same tour: 600 USD, 10% discount (60 USD), final 540 USD.
  - Click "Submit Booking" with an empty name: red message and red border.
  - Type an email with no @: red message and red border.
  - Fill in a name and an email with @: green confirmation with name and final total.

DESIGN DECISIONS
  - Name, email, tour and number of travellers are required (red star).
    Travel date is optional; if you pick one it cannot be in the past.
  - Discount: 10% off when there are 5 or more travellers (maximum 12).
  - The confirmation appears on the page only. Nothing is sent or saved.
  - Cards on the home page link to booking.html?tour=... so the matching tour
    is pre-selected in the form.
  - The Bootstrap page has its own small file (css/bootstrap-brand.css) because
    the hand-written .card and .badge rules would clash with Bootstrap's classes.

PART C - HAND-WRITTEN CSS vs BOOTSTRAP
  Bootstrap provides ready-made layout and component classes (navbar, grid, cards),
  so Part C needs far less custom CSS than the hand-written Part A.

PART D - BUG REPORTS
  The explanations and corrected code are in the PDF report (Lab5_Report.pdf).
