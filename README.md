# AI Quiz Solver (Chrome Extension)

A lightweight, non-intrusive Manifest V3 browser extension built for Chromium-based browsers (Chrome, Brave, Edge) that scans, extracts, and solves multiple-choice questions on any webpage using the Google Gemini API.

![AI Quiz Solver Demo](assets/sample.jpg)

---

## Features

* **One-Click Solving:** Hold `Option` (macOS) or `Alt` (Windows/Linux) and click any question to solve it immediately without opening popups.
* **Smart DOM Traversal:** Automatically detects the enclosing question card, text, and answer choices even if individual elements are nested.
* **Zero Copy Restrictions:** Bypasses webpage copy/selection restrictions and `user-select: none` blockers.
* **Round-Robin Multi-Key Failover:** Rotates across multiple API keys in persistent local storage and auto-fails over on `429` rate limits.
* **Minimalist Floating HUD:** Displays the exact option and a concise one-line explanation in a clean floating tooltip.
* **Low Latency:** Optimized token limits and deterministic model parameters for fast response times.

---

## Project Structure

```text
ai-quiz-solver/
├── manifest.json       # Manifest V3 configuration and permissions
├── background.js      # Service worker, API key rotation, Gemini API handler
├── content.js         # DOM observer, hotkey listener, and tooltip injector
├── .gitignore         # Prevents committing API keys & environment files
└── README.md          # Project documentation
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone [https://github.com/Navdeep0p/AI-QUIZ-SOLVER.git](https://github.com/Navdeep0p/AI-QUIZ-SOLVER.git)
cd AI-QUIZ-SOLVER

```

### 2. Configure Your API Key(s)

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/).
2. Open `background.js` and add your API key(s) to the `API_KEYS` array:

```javascript
const API_KEYS = [
  "YourFirstKeyHere",
  "YourSecondKeyHere"
  "YourThirdKeyHere" // Optional: Add more keys for round-robin rotation
];

```

### 3. Load the Extension in Your Browser

1. Open your Chromium browser and go to `chrome://extensions` (or `brave://extensions`).
2. Enable **Developer mode** using the toggle switch in the top-right corner.
3. Click **Load unpacked** in the top-left corner.
4. Select the `AI-QUIZ-SOLVER` project folder.

---

## Usage

1. Navigate to any practice quiz or test page.
2. Hold **`Option`** (macOS) or **`Alt`** (Windows/Linux) and **left-click** anywhere on the question text or container.
3. A green border flashes around the identified container, and a floating dark-mode tooltip appears next to your cursor displaying:
* **Option:** The exact matching option text.
* **Reason:** A single-line explanation for why the answer is correct.


4. Press **`Escape`** or click anywhere else to dismiss the tooltip.

---

## Configuration & Customization

* **Change AI Model:** Update the `MODEL_NAME` (`gemini-3.5-flash-lite` is the default model) variable in `background.js` if needed. (e.g., `gemini-3.7-flash`, `gemini-3.1-pro`).
* **Adjust Output Format:** Modify the system prompt in `background.js` to change the explanation style or add step-by-step math breakdowns.
* **Tooltip Styling:** Adjust colors, fonts, and borders in the `tooltip.style.cssText` section inside `content.js`.

---

## Disclaimer

This extension is built for educational and research purposes only. Users are responsible for adhering to the academic integrity policies and terms of service of the respective platforms they access.

---

## License

MIT License. Feel free to use, modify, and distribute this project.

```

```