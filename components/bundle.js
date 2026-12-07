/* @ds-bundle: {"format":4,"namespace":"ThirtyWest","components":[]} */
/* 30West has no script components: every component is markup styled by bundle.css. This file exists so the previews run live, and carries one helper. */
(function () {
  "use strict";
  /* cascade(root): turn the plain label of every .w30-button and .w30-link under root into the spring-cascade markup that bundle.css animates. Safe to call twice. */
  function cascade(root) {
    var scope = root || document;
    var list = scope.querySelectorAll(".w30-button, .w30-link");
    for (var n = 0; n < list.length; n++) {
      var el = list[n];
      if (el.querySelector(".w30-cas") || el.querySelector(".w30-needle")) continue;
      var svg = el.querySelector("svg");
      var label = el.textContent.replace(/\s+/g, " ").trim();
      if (!label) continue;
      var cas = document.createElement("span");
      cas.className = "w30-cas";
      cas.setAttribute("aria-hidden", "true");
      var i = 0, words = label.split(" ");
      for (var w = 0; w < words.length; w++) {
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
      el.textContent = "";
      el.setAttribute("aria-label", label);
      el.appendChild(cas);
      if (svg) {
        var ico = document.createElement("span");
        ico.className = "w30-ico";
        ico.setAttribute("aria-hidden", "true");
        ico.appendChild(svg);
        ico.appendChild(svg.cloneNode(true));
        el.appendChild(ico);
      }
    }
  }
  window.ThirtyWest = { cascade: cascade };
})();
