/* ══════════════════════════════════════════
   Pawlour — main.js
   jQuery: active nav · mobile nav ·
           delete pet · dark mode
══════════════════════════════════════════ */

$(document).ready(function () {

  /* ── 1. ACTIVE NAV LINK ──────────────── */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  $('.p-nav-links a').each(function () {
    var href = $(this).attr('href');
    if (href === currentPage) {
      $(this).addClass('active');
    }
  });

  /* ── 2. MOBILE NAV TOGGLE ────────────── */
  $('.p-nav-toggler').on('click', function () {
    $('.p-nav-links').toggleClass('open');
  });

  $('.p-nav-links a').on('click', function () {
    $('.p-nav-links').removeClass('open');
  });

  /* ── 3. DELETE PET ───────────────────── */
  $(document).on('click', '#body .btn-danger', function () {
    var index = parseInt($(this).data('index'));
    petsList.splice(index, 1);
    displayPets();
  });

  /* ── 4. DARK MODE TOGGLE ─────────────── */
  if (localStorage.getItem('pawlour-theme') === 'dark') {
    $('body').addClass('dark-mode');
    $('#dark-toggle').text('☀').attr('title', 'Switch to light mode');
  }

  $('#dark-toggle').on('click', function () {
    $('body').toggleClass('dark-mode');
    var isDark = $('body').hasClass('dark-mode');
    $(this).text(isDark ? '☀' : '☾').attr('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem('pawlour-theme', isDark ? 'dark' : 'light');
  });

});