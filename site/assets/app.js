// Email capture. Saves to Supabase `subscribers` table when configured.
(function () {
  var LW = window.LW || {};
  var pdf = (LW.root || '') + 'downloads/Launchwise-30-Content-Ideas.pdf';
  document.querySelectorAll('form.sub').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.email.value.trim().toLowerCase();
      var source = form.dataset.source || 'site';
      var msg = form.nextElementSibling;
      var btn = form.querySelector('button');
      var waitlist = source.indexOf('waitlist') === 0;
      btn.disabled = true;
      var done = function () {
        msg.className = 'form-msg ok';
        msg.innerHTML = waitlist
          ? "You're on the list! We'll email you at launch with your discount."
          : 'Done! <a href="' + pdf + '" download>Download your free guide →</a>';
        form.reset();
      };
      if (!LW.url || !LW.key) { done(); return; }
      fetch(LW.url + '/rest/v1/subscribers', {
        method: 'POST',
        headers: { apikey: LW.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ email: email, source: source }),
      }).then(function (r) {
        // 409 = already subscribed; treat as success
        if (r.ok || r.status === 409) done();
        else throw new Error(r.status);
      }).catch(function () {
        msg.className = 'form-msg err';
        msg.textContent = 'Something went wrong. Please try again.';
      }).finally(function () { btn.disabled = false; });
    });
  });
})();
