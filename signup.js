// Mailing-list signup. Posts to the email provider; shows a message in place
// without leaving the page. Without JavaScript the form still posts normally.
document.querySelectorAll('form.signup').forEach(function (form) {
  var status = form.parentNode.querySelector('.signup-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function () {
        form.hidden = true;
        status.textContent = 'Thank you. Please check your inbox for an email to confirm your address.';
      })
      .catch(function () {
        btn.disabled = false;
        status.innerHTML = 'Something went wrong. Please try again, or write to <a href="mailto:info@theicayurveda.com">info@theicayurveda.com</a>.';
      });
  });
});
