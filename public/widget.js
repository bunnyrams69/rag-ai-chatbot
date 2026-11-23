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
    "border:1px solid #e2e8f0",
    "width:380px",
    "height:580px",
    "max-height:calc(100vh - 120px)",
    "max-width:calc(100vw - 32px)",
    "border-radius:12px",
    "box-shadow:0 8px 30px rgba(15,23,42,0.12)",
    "background:#ffffff",
    "opacity:0",
    "transform:translateY(8px)",
    "transform-origin:bottom right",
    "pointer-events:none",
    "transition:opacity 160ms cubic-bezier(0.22,1,0.36,1),transform 160ms cubic-bezier(0.22,1,0.36,1)",
  ].join(";");

  var button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Open GlucoGuide diabetes education assistant");
  button.setAttribute("aria-expanded", "false");
  button.style.cssText = [
    "width:52px",
    "height:52px",
    "border-radius:12px",
    "border:1px solid rgba(255,255,255,0.12)",
    "cursor:pointer",
    "background:#0f172a",
    "color:#ffffff",
    "font-size:18px",
    "font-weight:600",
    "box-shadow:0 4px 12px rgba(15,23,42,0.15)",
    "transition:background-color 140ms ease",
    "display:flex",
    "align-items:center",
    "justify-content:center",
  ].join(";");

  var isOpen = false;

  function setIcon() {
    button.innerHTML = isOpen
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
      : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16m-8-8h16"></path><circle cx="12" cy="12" r="9"></circle></svg>';
    button.setAttribute("aria-label", isOpen ? "Close GlucoGuide" : "Open GlucoGuide");
  }

  function open() {
    isOpen = true;
    iframe.style.opacity = "1";
    iframe.style.transform = "translateY(0)";
    iframe.style.pointerEvents = "auto";
    button.setAttribute("aria-expanded", "true");
    setIcon();
  }

  function close() {
    isOpen = false;
    iframe.style.opacity = "0";
    iframe.style.transform = "translateY(8px)";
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
    button.style.backgroundColor = "#1e293b";
  });

  button.addEventListener("mouseleave", function () {
    button.style.backgroundColor = "#0f172a";
  });

  // Allow the embed page to ask the host to close the panel
  window.addEventListener("message", function (event) {
    if (event.origin !== appUrl) {
      return;
    }
    if (event.data && event.data.type === "gg:close") {
      close();
    }
  });

  root.appendChild(iframe);
  root.appendChild(button);
  document.body.appendChild(root);
  setIcon();
})();
