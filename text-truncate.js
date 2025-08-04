class TextTruncate extends HTMLElement {
	constructor() {
		super();

		this.attachShadow({ mode: 'open' });
	}

	connectedCallback() {
		let lines = this.getAttribute('lines');

		if (!lines || isNaN(lines)) {
			lines = '1';
		}

		const text = this.textContent.trim();

		const styles = `
      <style>
      .js-truncate-text {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        -webkit-line-clamp: ${lines};
      }
      </style>
    `;
		const element = `
      ${styles}
      <p class="js-truncate-text">
        ${text}
      </p>
    `;

		this.shadowRoot.innerHTML = element;
	}
}

customElements.define('text-truncate', TextTruncate);
