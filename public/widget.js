/**
 * GlucoGuide embed widget.
 *
 * Drop this script onto any page to add a floating diabetes education
 * chatbot. The launcher and chat panel are isolated inside an iframe so the
 * host site's styles cannot leak in or out.
 *
 * Usage:
 *   <script>
 *     window.GlucoGuide = { appUrl: "https://app.example.com" };
 *   </script>
 *   <script src="https://app.example.com/widget.js" defer></script>
 */
(function () {
  "use strict";

  var config = window.GlucoGuide || {};
  var appUrl = (config.appUrl || window.location.origin).replace(/\/$/, "");
  var position = config.position || "bottom-right";
  var theme = config.theme || "light";

  // Avoid double-inserting the widget on a page that re-renders the script.
  if (document.getElementById("gg-widget-root")) {
    return;
  }

  var root = document.createElement("div");
  root.id = "gg-widget-root";
  root.setAttribute("data-gg-theme", theme);
  root.style.cssText = [
    "position:fixed",
    "z-index:2147483646",
    "right:24px",
    "bottom:24px",
    "display:flex",
    "flex-direction:column",
    "align-items:flex-end",
    "gap:12px",
    "font-family:Inter,Segoe UI,system-ui,sans-serif",
  ].join(";");

  if (position === "bottom-left") {
    root.style.right = "auto";
    root.style.left = "24px";
    root.style.alignItems = "flex-start";
  }

  var iframe = document.createElement("iframe");
  iframe.src = appUrl + "/embed";
  iframe.title = "GlucoGuide diabetes education assistant";
  iframe.loading = "lazy";
  iframe.setAttribute("allow", "clipboard-write");
  iframe.style.cssText = [
    "border:0",
    "width:380px",
    "height:600px",
    "max-height:calc(100vh - 120px)",
    "max-width:calc(100vw - 32px)",
    "border-radius:16px",
    "box-shadow:0 24px 48px rgba(15,31,61,0.18)",
    "background:#fff",
    "opacity:0",
    "transform:translateY(12px) scale(0.98)",
    "transform-origin:bottom right",
    "pointer-events:none",
    "transition:opacity 180ms ease,transform 180ms ease",
  ].join(";");

  var button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Open GlucoGuide diabetes education assistant");
  button.setAttribute("aria-expanded", "false");
  button.style.cssText = [
    "width:60px",
    "height:60px",
    "border-radius:50%",
    "border:0",
    "cursor:pointer",
    "background:linear-gradient(135deg,#1f6feb,#14b8a6)",
    "color:#fff",
    "font-size:26px",
    "font-weight:700",
    "box-shadow:0 8px 24px rgba(31,111,235,0.35)",
    "transition:transform 150ms ease,box-shadow 150ms ease",
    "display:flex",
    "align-items:center",
    "justify-content:center",
  ].join(";");

  var isOpen = false;

  function setIcon() {
    button.textContent = isOpen ? "×" : "G";
    button.setAttribute("aria-label", isOpen ? "Close GlucoGuide" : "Open GlucoGuide");
  }

  function open() {
    isOpen = true;
    iframe.style.opacity = "1";
    iframe.style.transform = "translateY(0) scale(1)";
    iframe.style.pointerEvents = "auto";
    button.setAttribute("aria-expanded", "true");
    setIcon();
  }

  function close() {
    isOpen = false;
    iframe.style.opacity = "0";
    iframe.style.transform = "translateY(12px) scale(0.98)";
    iframe.style.pointerEvents = "none";
    button.setAttribute("aria-expanded", "false");
    setIcon();
  }

  button.addEventListener("click", function () {
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  button.addEventListener("mouseenter", function () {
    button.style.transform = "translateY(-2px) scale(1.04)";
  });

  button.addEventListener("mouseleave", function () {
    button.style.transform = "translateY(0) scale(1)";
  });

  // Allow the embed page to ask the host to close the panel (e.g. when the
  // user clicks an external link or finishes a flow).
  window.addEventListener("message", function (event) {
    if (event.origin !== appUrl) {
      return;
    }
    if (event.data && event.data.type === "gg:close") {
      close();
    }
  });

  // Inject the iframe first so the button sits on top of it visually.
  root.appendChild(iframe);
  root.appendChild(button);
  document.body.appendChild(root);
  setIcon();
})();
