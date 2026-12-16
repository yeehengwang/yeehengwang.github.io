(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-copy-target");
      var block = document.getElementById(id);
      if (!block) return;
      var text = block.textContent.replace(/^\n+|\n+$/g, "");
      copyText(text).then(function () {
        var previous = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = "Copied";
        window.setTimeout(function () {
          btn.classList.remove("copied");
          btn.textContent = previous;
        }, 1600);
      });
    });
  });
})();
