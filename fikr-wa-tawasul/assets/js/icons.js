/* فِكْر وتواصُل — حاقن مجموعة الأيقونات (SVG Sprite) */
(function () {
  "use strict";
  var S = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">';
  var icon = function (id, inner) { return '<symbol id="' + id + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</symbol>'; };

  S += icon('i-quill', '<path d="M20.5 3.5c-6 0-11 4.5-13 10.5L4 21l3.5-1c6-2 12.5-7 13-16.5z" fill="currentColor" stroke="none" opacity=".18"/><path d="M20.5 3.5C14 3.5 9 8 7 14l-3 7"/><path d="M20.5 3.5c.5 9.5-6 14.5-13 16.5"/><path d="M4 21l3.5-1c2.5-.8 4.9-2.2 7-4"/>');
  S += icon('i-menu', '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="14" y2="17"/>');
  S += icon('i-x', '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>');
  S += icon('i-arrow-left', '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>');
  S += icon('i-chevron-left', '<polyline points="15 18 9 12 15 6"/>');
  S += icon('i-chevron-down', '<polyline points="6 9 12 15 18 9"/>');
  S += icon('i-mail', '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6L22 7"/>');
  S += icon('i-send', '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>');
  S += icon('i-map-pin', '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>');
  S += icon('i-clock', '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>');
  S += icon('i-calendar', '<rect x="3" y="5" width="18" height="16" rx="3"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/>');
  S += icon('i-tag', '<path d="M20.6 13.4 12 22l-9-9V4a1 1 0 0 1 1-1h9l7.6 7.6a2 2 0 0 1 0 2.8z" transform="scale(-1,1) translate(-24,0)"/><circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none"/>');
  S += icon('i-user', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>');
  S += icon('i-users', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.4 2.9-5.5 6.5-5.5s6.5 2.1 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.8c1.9.8 3 2.3 3 4.2"/>');
  S += icon('i-play', '<polygon points="7 4 20 12 7 20 7 4" fill="currentColor"/>');
  S += icon('i-eye', '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>');
  S += icon('i-check', '<polyline points="20 6 9 17 4 12"/>');
  S += icon('i-check-circle', '<circle cx="12" cy="12" r="9"/><polyline points="8 12.5 11 15.5 16 9.5"/>');
  S += icon('i-shield', '<path d="M12 2 4 5.5v5.6c0 5 3.4 8.6 8 10.9 4.6-2.3 8-5.9 8-10.9V5.5L12 2z"/><polyline points="9 11.5 11.3 14 15.5 9.5"/>');
  S += icon('i-cookie', '<path d="M21 12a9 9 0 1 1-9-9c0 2 1.5 3 3 3s1 2 2.5 2.5S21 10 21 12z"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="13" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1" fill="currentColor" stroke="none"/>');
  S += icon('i-book', '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>');
  S += icon('i-book-open', '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>');
  S += icon('i-lightbulb', '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/>');
  S += icon('i-pen', '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>');
  S += icon('i-target', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>');
  S += icon('i-heart', '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>');
  S += icon('i-quote', '<path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7a4 4 0 0 1-4 4" fill="currentColor" stroke="none"/><path d="M19 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7a4 4 0 0 1-4 4" fill="currentColor" stroke="none"/>');
  S += icon('i-compass', '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" fill="currentColor" stroke="none" opacity=".3"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>');
  S += icon('i-sparkles', '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>');
  S += icon('i-phone', '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.13 1 .36 2 .72 2.9a2 2 0 0 1-.45 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.36 1.9.6 2.9.72A2 2 0 0 1 22 16.9z"/>');
  S += icon('i-search', '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.7" y2="16.7"/>');
  S += icon('i-youtube', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/>');
  S += icon('i-facebook', '<path d="M14 8h3V4.5h-3A4.5 4.5 0 0 0 9.5 9v2.5H7V15h2.5v6H13v-6h3l.5-3.5H13V9a1 1 0 0 1 1-1z"/>');
  S += icon('i-instagram', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>');
  S += icon('i-telegram', '<path d="M22 3 2 10.5l5.5 2L9.5 19l3-3.5L18 19z"/><path d="M7.5 12.5 18 6"/>');
  /* أيقونات العلامات التجارية (مسارات رسمية مصغرة للتناسق) */
  S += '<symbol id="i-linkedin" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path transform="translate(1.9 1.9) scale(.842)" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></symbol>';
  S += '<symbol id="i-x-twitter" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path transform="translate(2.2 2.2) scale(.817)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></symbol>';
  S += icon('i-share', '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><line x1="8.3" y1="10.8" x2="15.7" y2="7.2"/><line x1="8.3" y1="13.2" x2="15.7" y2="16.8"/>');
  S += icon('i-star', '<polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.2 17.9 20.8 12 17.6 6.1 20.8 7.3 14.2 2.5 9.5 9.1 8.6 12 2.5" fill="currentColor" stroke="none"/>');
  S += icon('i-file', '<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><polyline points="14 2 14 7 19 7"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>');
  S += icon('i-globe', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>');
  S += icon('i-message', '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="12.5" x2="13" y2="12.5"/>');
  S += '</svg>';

  if (document.body) document.body.insertAdjacentHTML('afterbegin', S);
})();
