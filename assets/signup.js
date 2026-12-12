/* Open and Teach email signup (EmailOctopus).
   The form ID below comes from the EmailOctopus "Add to your website" code.
   Empty it ('') and the box falls back to emailing openandteach@gmail.com. */
var EO_FORM_ID = 'fb776812-f5e7-11f1-a2a3-3b2e947d4015';
var EO_HOST = 'https://eomail5.com/form/';

(function () {
  var box = document.querySelector('form.oat-sub');
  if (!box) return;

  if (!EO_FORM_ID) {
    box.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = box.querySelector('input[type=email]').value;
      location.href = 'mailto:openandteach@gmail.com?subject=' + encodeURIComponent('Subscribe: ' + m) +
        '&body=' + encodeURIComponent('Please add me to the Open and Teach list: ' + m);
    });
    return;
  }

  // Match the EmailOctopus form to the site's look.
  var css = document.createElement('style');
  css.textContent =
    '.oat-eo{max-width:460px;margin:0 auto}' +
    '.oat-eo [data-form]{--button-colour:#4F9B45;--button-text-colour:#fff;font-family:Nunito,sans-serif}' +
    '.oat-eo .emailoctopus-form input[type=email]{padding:12px 14px;border:1px solid #b9c6ee;border-radius:10px;font-size:16px}' +
    '.oat-eo .emailoctopus-form input[type=submit]{background:#4F9B45!important;color:#fff!important;border:0;border-radius:999px;font-weight:800;font-size:16px;padding:12px 22px;cursor:pointer}' +
    '.oat-eo .emailoctopus-error-message{color:#b3261e;font-weight:700}' +
    '.oat-eo .emailoctopus-success-message{color:#1F2B5E;font-weight:800}';
  document.head.appendChild(css);

  // Swap the placeholder box for the real EmailOctopus form.
  var wrap = document.createElement('div');
  wrap.className = 'oat-eo';
  var s = document.createElement('script');
  s.async = true;
  s.src = EO_HOST + EO_FORM_ID + '.js';
  s.setAttribute('data-form', EO_FORM_ID);
  wrap.appendChild(s);
  box.parentNode.replaceChild(wrap, box);

  // After a successful signup, send people to the thank-you page with the free lesson.
  var thanks = (location.pathname.indexOf('/china/') > -1 ? '../' : '') + 'thanks.html';
  new MutationObserver(function () {
    var ok = wrap.querySelector('.emailoctopus-success-message');
    if (ok && ok.textContent.trim()) { setTimeout(function () { location.href = thanks; }, 800); }
  }).observe(wrap, { subtree: true, childList: true, characterData: true });
})();
