(() => {
  "use strict";

  function getExternalDestination(anchor) {
    if (anchor.hasAttribute("download") || anchor.hasAttribute("data-skip-link-confirm")) return null;

    let destination;
    try {
      destination = new URL(anchor.href, document.baseURI);
    } catch (_) {
      return null;
    }

    if (destination.protocol === "mailto:") {
      return { destination, type: "email" };
    }

    if ((destination.protocol === "http:" || destination.protocol === "https:") &&
        destination.origin !== window.location.origin) {
      return { destination, type: "external" };
    }

    return null;
  }

  function confirmationMessage(destination, type) {
    if (type === "email") {
      let recipient = destination.pathname || "";
      try {
        recipient = decodeURIComponent(recipient);
      } catch (_) {
        // Preserve the original recipient if the address contains malformed URL escapes.
      }
      recipient = recipient.trim();
      return recipient
        ? `Open your email app to contact ${recipient}?`
        : "Open your email app to continue?";
    }

    return `You're leaving CBI Unlimited Clipboard to visit ${destination.hostname}. Continue?`;
  }

  function handleLinkActivation(event) {
    if (event.defaultPrevented) return;

    const auxiliaryClick = event.type === "auxclick";
    if (auxiliaryClick ? event.button !== 1 : event.button !== 0) return;

    const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!anchor) return;

    const match = getExternalDestination(anchor);
    if (!match) return;

    event.preventDefault();

    const { destination, type } = match;
    if (!window.confirm(confirmationMessage(destination, type))) return;

    if (type === "email") {
      window.location.assign(destination.href);
      return;
    }

    const target = (anchor.target || "").toLowerCase();
    const openNewContext = target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || auxiliaryClick;

    if (openNewContext) {
      window.open(destination.href, "_blank", "noopener,noreferrer");
      return;
    }

    if (target && target !== "_self") {
      window.open(destination.href, anchor.target, "noopener,noreferrer");
      return;
    }

    window.location.assign(destination.href);
  }

  document.addEventListener("click", handleLinkActivation);
  document.addEventListener("auxclick", handleLinkActivation);
})();
