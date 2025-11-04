class ProfileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    // Cargar el CSS externo
    const css = await fetch("/style.css").then(res => res.text());

    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <div class="card">
        <img class="avatar" src="${this.getAttribute('image')}" alt="Foto de perfil">
        <h2 class="name">${this.getAttribute('name')}</h2>
        <h4 class="username">@${this.getAttribute('username')}</h4>
        <button class="follow-btn">Seguir</button>
      </div>
    `;

    this.followButton = this.shadowRoot.querySelector(".follow-btn");
    this.isFollowing = false;

    this.followButton.addEventListener("click", () => {
      this.isFollowing = !this.isFollowing;
      this.updateButton();
    });
  }

  updateButton() {
    this.followButton.textContent = this.isFollowing ? "Siguiendo" : "Seguir";
    this.followButton.classList.toggle("following", this.isFollowing);
  }
}

customElements.define("profile-card", ProfileCard);
