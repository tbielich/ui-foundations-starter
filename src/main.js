import "./style.css";
import "ui-foundations/core.css";
import "ui-foundations/ui.css";
import "ui-foundations/tokens/primitives.css";
import "ui-foundations/tokens/brand-a.css";
import "ui-foundations/tokens/brand-b.css";
import "ui-foundations/tokens/color-light.css";
import "ui-foundations/tokens/color-dark.css";
import "ui-foundations/tokens/semantic.css";
import "ui-foundations/tokens/components.css";

const root = document.documentElement;
root.dataset.brand = "a"; // "a" | "b"
root.dataset.mode = "light"; // "light" | "dark"

window.setBrand = (brand) => {
  root.dataset.brand = brand;
};

window.setMode = (mode) => {
  if (mode === "dark") root.dataset.mode = "dark";
  else root.dataset.mode = "light";
};

document.querySelector("#app").innerHTML = `
  <main class="page">
    <header class="hero">
      <h1>UI Foundations - Vanilla Example</h1>
      <p>Example page using the published package classes <code>.uif-button</code>, <code>.uif-input</code>, <code>.uif-field-label</code>, and <code>.uif-checkbox</code>.</p>
    </header>

    <section class="grid">
      <article class="card form">
        <h2>Newsletter Form</h2>
        <div class="stack">
          <label class="uif-field-label" for="email">
            <span class="uif-label-content">
              <span class="uif-label-content-text">Email address</span>
            </span>
          </label>
          <input class="uif-input" id="email" type="email" placeholder="you@example.com" />

          <label class="uif-checkbox-field">
            <input class="uif-checkbox" type="checkbox" />
            <span class="uif-checkbox-field-text">I agree to receive product updates</span>
          </label>

          <div class="button-group" role="group" aria-label="Form actions">
            <button class="uif-button" type="button">
              <span class="uif-label-content"><span class="uif-label-content-text">Submit</span></span>
            </button>
            <button class="uif-button outline" type="button">
              <span class="uif-label-content"><span class="uif-label-content-text">Preview</span></span>
            </button>
            <button class="uif-button ghost" type="button">
              <span class="uif-label-content"><span class="uif-label-content-text">Reset</span></span>
            </button>
          </div>
        </div>
      </article>

      <article class="card actions">
        <h2>Button States</h2>
        <div class="stack">
          <button class="uif-button" type="button"><span class="uif-label-content"><span class="uif-label-content-text">Primary</span></span></button>
          <button class="uif-button outline" type="button"><span class="uif-label-content"><span class="uif-label-content-text">Outline</span></span></button>
          <button class="uif-button ghost" type="button"><span class="uif-label-content"><span class="uif-label-content-text">Ghost</span></span></button>
          <button class="uif-button" type="button" disabled><span class="uif-label-content"><span class="uif-label-content-text">Disabled</span></span></button>
        </div>
        <p class="help">Run <code>npm run dev</code> to preview.</p>
      </article>
    </section>
  </main>
`;
