(() => {
  // 1. Create Floating Tooltip Container
  let tooltip = document.getElementById("quiz-solver-floating-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "quiz-solver-floating-tooltip";
    tooltip.style.cssText = `
      position: absolute;
      display: none;
      z-index: 2147483647 !important;
      max-width: 380px;
      padding: 12px 16px;
      background: #181825 !important;
      color: #cdd6f4 !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      font-size: 13px !important;
      line-height: 1.5 !important;
      border-radius: 8px !important;
      box-shadow: 0 8px 24px rgba(0,0,0,0.4) !important;
      border: 1px solid #45475a !important;
      pointer-events: auto !important;
      user-select: text !important;
    `;
    document.documentElement.appendChild(tooltip);
  }

  function showTooltip(htmlContent, x, y) {
    tooltip.innerHTML = htmlContent;
    tooltip.style.left = `${Math.min(x + 10, window.innerWidth - 400)}px`;
    tooltip.style.top = `${y + 15}px`;
    tooltip.style.display = "block";
  }

  function hideTooltip() {
    tooltip.style.display = "none";
  }

  // Dismiss tooltip on Escape key or outside click
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideTooltip();
  });

  // Find the true parent card containing both question and options
  function findQuizCard(startEl) {
    let current = startEl;

    while (current && current !== document.body && current !== document.documentElement) {
      // Check if current container has multiple radio buttons, checkboxes, or list items
      const inputs = current.querySelectorAll('input[type="radio"], input[type="checkbox"], li, button, [role="radio"]');
      
      // If container holds 2 or more options/inputs and contains enough text, this is the full card
      if (inputs.length >= 2 && current.innerText.trim().length > 50) {
        return current;
      }
      
      // Fallback: Check if the text length expands significantly when going up
      if (current.parentElement && current.parentElement.innerText.trim().length > current.innerText.trim().length + 40) {
        // Continue going up to capture all options
      }

      current = current.parentElement;
    }

    return startEl;
  }

  // Handler for Option / Alt + Click
  function handleTrigger(e) {
    if (!e.altKey) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    const targetCard = findQuizCard(e.target);
    const questionText = (targetCard?.innerText || "").trim();

    if (!questionText) {
      console.warn("Auto Quiz Solver: No text detected.");
      return;
    }

    // Flash green outline on selected container for visual confirmation
    const originalOutline = targetCard.style.outline;
    targetCard.style.outline = "2px solid #a6e3a1";
    setTimeout(() => {
      targetCard.style.outline = originalOutline;
    }, 1200);

    // Show loading state
    showTooltip("<span style='color:#f9e2af;'>⏳ Scanning question + options...</span>", e.pageX, e.pageY);

    // Send payload to background
    chrome.runtime.sendMessage({ action: "ask_ai", prompt: questionText }, (res) => {
      if (chrome.runtime.lastError) {
        showTooltip(`<span style='color:#f38ba8;'>⚠️ Extension Error: ${chrome.runtime.lastError.message}</span>`, e.pageX, e.pageY);
        return;
      }

      if (!res || res.error) {
        showTooltip(`<span style='color:#f38ba8;'>⚠️ Error: ${res?.error || "No response received"}</span>`, e.pageX, e.pageY);
      } else {
        const formatted = res.answer
          .replace(/\n/g, "<br>")
          .replace(/Option:/gi, "<strong style='color:#a6e3a1;'>Option:</strong>")
          .replace(/Reason:/gi, "<strong style='color:#89b4fa;'>Reason:</strong>");

        showTooltip(formatted, e.pageX, e.pageY);
      }
    });
  }

  window.addEventListener("click", handleTrigger, true);
  window.addEventListener("auxclick", handleTrigger, true);
})();