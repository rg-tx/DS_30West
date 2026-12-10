/* @ds-bundle: {"format":4,"namespace":"ThirtyWest","components":[]} */
/* Shared enhancements for the 30West component previews and homepage. */
(function () {
  "use strict";
  /* cascade(root): turn the plain label of every .w30-button and .w30-link under root into the spring-cascade markup that bundle.css animates. Safe to call twice. */
  function cascade(root) {
    var scope = root || document;
    var list = scope.querySelectorAll(".w30-button, .w30-link");
    for (var n = 0; n < list.length; n++) {
      var el = list[n];
      if (el.querySelector(".w30-cas") || el.querySelector(".w30-needle")) continue;
      var svg = el.querySelector(":scope > svg");
      var labelSource = el.querySelector("[data-cascade-label]") || el;
      var labelNodes = Array.from(labelSource.childNodes).filter(node =>
        node.nodeType === Node.TEXT_NODE ||
        (node.nodeType === Node.ELEMENT_NODE && !node.matches('svg, [aria-hidden="true"]'))
      );
      var label = labelNodes.map(node => node.textContent).join("").replace(/\s+/g, " ").trim();
      if (!label) continue;
      var cas = document.createElement("span");
      cas.className = "w30-cas";
      cas.setAttribute("aria-hidden", "true");
      var i = 0, words = label.split(" ");
      for (var w = 0; w < words.length; w++) {
        // The visual gap between flex items does not supply a word boundary to text readers.
        if (w > 0) cas.appendChild(document.createTextNode(" "));
        var word = document.createElement("span");
        word.className = "w";
        for (var c = 0; c < words[w].length; c++) {
          var cell = document.createElement("span");
          cell.className = "c";
          cell.style.setProperty("--i", String(i++));
          var b = document.createElement("b");
          b.textContent = words[w].charAt(c);
          cell.appendChild(b);
          word.appendChild(cell);
        }
        cas.appendChild(word);
      }
      if (!el.hasAttribute("aria-label")) {
        var accessibleLabel = labelSource === el ? label : el.innerText.replace(/\s+/g, " ").trim();
        el.setAttribute("aria-label", accessibleLabel);
      }
      labelNodes[0].before(cas);
      labelNodes.forEach(node => node.remove());
      if (svg) {
        var ico = document.createElement("span");
        ico.className = "w30-ico";
        ico.setAttribute("aria-hidden", "true");
        svg.replaceWith(ico);
        ico.appendChild(svg);
        ico.appendChild(svg.cloneNode(true));
      }
    }
  }
  function enhanceConversation(form) {
    const name = form.querySelector('#person');
    const message = form.querySelector('#message');
    const copy = form.querySelector('#copy');
    const status = form.querySelector('#contact-status');
    const messageError = form.querySelector('#message-error');
    const manualCopy = form.querySelector('#manual-copy');
    const draft = form.querySelector('#email-draft');
    const recipient = new URL(form.action).pathname;
    const subject = form.elements.namedItem('subject').value;
    const description = message.getAttribute('aria-describedby');

    function hasMessage() {
      if (message.value.trim()) return true;
      messageError.hidden = false;
      message.setAttribute('aria-describedby', [messageError.id, description].filter(Boolean).join(' '));
      message.setAttribute('aria-invalid', 'true');
      message.focus();
      return false;
    }

    for (const field of [name, message].filter(Boolean)) {
      field.addEventListener('input', () => {
        if (!messageError.hidden && message.value.trim()) {
          messageError.hidden = true;
          message.removeAttribute('aria-invalid');
          if (description) message.setAttribute('aria-describedby', description);
          else message.removeAttribute('aria-describedby');
        }
        status.textContent = '';
        manualCopy.hidden = true;
      });
    }

    function draftBody() {
      return [message.value.trim(), name?.value.trim()].filter(Boolean).join('\n\n');
    }

    function fullEmail() {
      return 'To: ' + recipient + '\nSubject: ' + subject + '\n\n' + draftBody();
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!hasMessage()) return;
      const body = encodeURIComponent(draftBody());
      status.textContent = 'If your email app didn’t open, choose Copy draft.';
      window.location.href = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + body;
    });

    copy.addEventListener('click', async () => {
      if (!hasMessage()) return;
      const email = fullEmail();
      try {
        await navigator.clipboard.writeText(email);
        if (email !== fullEmail()) return;
        manualCopy.hidden = true;
        status.textContent = 'Draft copied. The first two lines give the recipient and subject.';
      } catch {
        if (email !== fullEmail()) return;
        draft.value = email;
        manualCopy.hidden = false;
        status.textContent = 'Copy the selected draft. Use its first two lines for the recipient and subject.';
        draft.focus();
        draft.select();
      }
    });
    form.noValidate = true;
    const signature = form.querySelector('#signature-field');
    if (signature) signature.hidden = false;
    copy.hidden = false;
  }
  function enhanceMobileNav(menu) {
    if (!menu) return;

    document.addEventListener('click', event => {
      if (!menu.open) return;
      if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
  window.ThirtyWest = { cascade: cascade, enhanceConversation: enhanceConversation, enhanceMobileNav: enhanceMobileNav };
})();
