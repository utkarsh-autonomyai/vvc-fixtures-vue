// Vanilla custom element with an OPEN shadow root — a shadow-DOM test case
// for the design tool (its own encapsulated <style> + a .chip span).
export class XBadge extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return
    const shadow = this.attachShadow({ mode: 'open' })

    const style = document.createElement('style')
    style.textContent = `
      .chip {
        color: rgb(20, 80, 160);
        padding: 6px;
        width: 8rem;
        display: inline-block;
        border: 1px solid currentColor;
        border-radius: 999px;
        text-align: center;
      }
      .chip::before {
        content: "★";
        color: rgb(200, 40, 40);
        margin-right: 4px;
      }
    `

    const span = document.createElement('span')
    span.className = 'chip'
    span.textContent = this.getAttribute('label') ?? 'Badge'

    shadow.append(style, span)
  }
}

if (!customElements.get('x-badge')) {
  customElements.define('x-badge', XBadge)
}
