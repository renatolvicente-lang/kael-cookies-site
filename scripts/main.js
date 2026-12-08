(() => {
  const config = window.KAEL_CONFIG || {};
  const products = window.KAEL_PRODUCTS || [];

  function createWhatsAppUrl(productName) {
    const phone = (config.whatsapp || "").replace(/\D/g, "");
    const message = encodeURIComponent(`Estou interessado em ${productName}`);
    return `https://wa.me/${phone}?text=${message}`;
  }

  function productCard(product) {
    return `
      <div class="col-sm-6 col-lg-4">
        <article class="card product-card h-100">
          <a class="product-image-link" href="${createWhatsAppUrl(product.name)}" target="_blank" rel="noopener noreferrer" aria-label="Pedir ${product.name} pelo WhatsApp">
            <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" loading="lazy">
            <span class="product-order">Pedir pelo WhatsApp ↗</span>
          </a>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start gap-2"><h3 class="card-title">${product.name}</h3><span class="product-price">${product.price}</span></div>
            <p class="card-text">${product.description}</p>
            <a class="product-link mt-auto" href="${createWhatsAppUrl(product.name)}" target="_blank" rel="noopener noreferrer">Quero esse cookie <span>↗</span></a>
          </div>
        </article>
      </div>`;
  }

  const featuredContainer = document.getElementById("featuredProducts");
  if (featuredContainer) {
    featuredContainer.innerHTML = products.filter(product => product.featured).map(productCard).join("");
  }

  const catalogContainer = document.getElementById("allProducts");
  if (catalogContainer) {
    catalogContainer.innerHTML = products.map(productCard).join("");
    const count = document.getElementById("productCount");
    if (count) count.textContent = `${products.length} sabores`;
  }

  const contactsContainer = document.getElementById("contactLinks");
  if (contactsContainer) {
    const phone = (config.whatsapp || "").replace(/\D/g, "");
    const contacts = [
      { label: "WhatsApp", detail: "Faça seu pedido por mensagem", href: `https://wa.me/${phone}`, icon: "↗" },
      { label: "Instagram", detail: "Acompanhe nossas novidades", href: config.instagram || "#", icon: "◎" },
      { label: "E-mail", detail: config.email || "Atualize o e-mail em scripts/config.js", href: `mailto:${config.email || ""}`, icon: "✉" }
    ];
    contactsContainer.innerHTML = contacts.map(contact => `
      <a class="contact-link" href="${contact.href}" target="_blank" rel="noopener noreferrer">
        <span><strong>${contact.label}</strong><small>${contact.detail}</small></span><span class="contact-arrow">${contact.icon}</span>
      </a>`).join("");
  }

  document.querySelectorAll("#currentYear").forEach(element => {
    element.textContent = new Date().getFullYear();
  });
})();