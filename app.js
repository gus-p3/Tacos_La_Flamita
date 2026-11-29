(() => {
  const state = {
    // { [itemId]: { qty: number, option: string } }
    menuCart: {},
    // [{ uid, meat, amount }]
    carne50Items: [],
    // [{ uid, id, name, price, qty }]
    extraDrinks: [],
    // bebida seleccionada directamente en el <select>
    selectedDrinkId: "",
    selectedDrinkQty: 1
  };

  const allMenuItemsMap = new Map();
  MENU_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item) => {
      allMenuItemsMap.set(item.id, { ...item, categoryName: cat.name });
    });
  });

  const allDrinksMap = new Map();
  DRINK_GROUPS.forEach((grp) => {
    grp.items.forEach((drink) => allDrinksMap.set(drink.id, drink));
  });

  // DOM refs
  const categoryTabsEl = document.getElementById("categoryTabs");
  const menuContainerEl = document.getElementById("menuContainer");
  const menuSearchEl = document.getElementById("menuSearch");
  const carne50TypeEl = document.getElementById("carne50Type");
  const carne50AmountEl = document.getElementById("carne50Amount");
  const carne50ErrorEl = document.getElementById("carne50Error");
  const addCarne50Btn = document.getElementById("addCarne50Btn");
  const drinkSelectEl = document.getElementById("drinkSelect");
  const drinkQtyEl = document.getElementById("drinkQty");
  const drinkMinusBtn = document.getElementById("drinkMinus");
  const drinkPlusBtn = document.getElementById("drinkPlus");
  const addExtraDrinkBtn = document.getElementById("addExtraDrinkBtn");
  const addedDrinksListEl = document.getElementById("addedDrinksList");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const grandTotalEl = document.getElementById("grandTotal");
  const headerTotalAmountEl = document.getElementById("headerTotalAmount");
  const mobileItemCountEl = document.getElementById("mobileItemCount");
  const mobileTotalEl = document.getElementById("mobileTotal");
  const clearOrderBtn = document.getElementById("clearOrderBtn");
  const orderFormEl = document.getElementById("orderForm");
  const studentNameEl = document.getElementById("studentName");
  const orderNotesEl = document.getElementById("orderNotes");
  const formAlertEl = document.getElementById("formAlert");
  const submitBtn = document.getElementById("submitBtn");
  const confirmModalEl = document.getElementById("confirmModal");
  const modalDescEl = document.getElementById("modalDesc");
  const modalSummaryEl = document.getElementById("modalSummary");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function formatMoney(n) {
    return `$${Number(n).toLocaleString("es-MX")}`;
  }

  function showAlert(msg, type = "error") {
    formAlertEl.textContent = msg;
    formAlertEl.className = `form-alert ${type}`;
    formAlertEl.hidden = false;
  }

  function hideAlert() {
    formAlertEl.hidden = true;
  }

  function initTabs() {
    const tabs = [
      { id: "sec-carne-50", label: "Carne desde $50" },
      ...MENU_CATEGORIES.map((c) => ({ id: `sec-${c.id}`, label: c.name })),
      { id: "sec-bebidas", label: "Bebidas" }
    ];

    categoryTabsEl.innerHTML = tabs
      .map(
        (t, idx) =>
          `<a href="#${t.id}" class="cat-tab${idx === 0 ? " active" : ""}">${t.label}</a>`
      )
      .join("");

    categoryTabsEl.addEventListener("click", (e) => {
      const link = e.target.closest(".cat-tab");
      if (!link) return;
      categoryTabsEl.querySelectorAll(".cat-tab").forEach((el) => el.classList.remove("active"));
      link.classList.add("active");
    });
  }

  function initCarne50() {
    carne50TypeEl.innerHTML = CARNE_50_OPTIONS.map(
      (meat) => `<option value="${meat}">${meat}</option>`
    ).join("");

    document.querySelectorAll(".quick-amounts .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        carne50AmountEl.value = btn.dataset.amount;
        carne50ErrorEl.textContent = "";
      });
    });

    addCarne50Btn.addEventListener("click", () => {
      const meat = carne50TypeEl.value;
      const amount = Number(carne50AmountEl.value);
      if (!Number.isFinite(amount) || amount < 50) {
        carne50ErrorEl.textContent = "El monto mínimo es de $50 pesos.";
        carne50AmountEl.focus();
        return;
      }
      carne50ErrorEl.textContent = "";
      state.carne50Items.push({
        uid: `c50-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        meat,
        amount: Math.round(amount)
      });
      renderCart();
    });
  }

  function initDrinks() {
    const groupsHtml = DRINK_GROUPS.map((grp) => {
      const opts = grp.items
        .map((d) => `<option value="${d.id}">${d.name} — ${formatMoney(d.price)}</option>`)
        .join("");
      return `<optgroup label="${grp.group}">${opts}</optgroup>`;
    }).join("");

    drinkSelectEl.innerHTML = `<option value="">-- Sin bebida ($0) --</option>${groupsHtml}`;

    drinkSelectEl.addEventListener("change", () => {
      state.selectedDrinkId = drinkSelectEl.value;
      renderCart();
    });

    drinkMinusBtn.addEventListener("click", () => {
      if (state.selectedDrinkQty > 1) {
        state.selectedDrinkQty -= 1;
        drinkQtyEl.value = state.selectedDrinkQty;
        renderCart();
      }
    });

    drinkPlusBtn.addEventListener("click", () => {
      if (state.selectedDrinkQty < 20) {
        state.selectedDrinkQty += 1;
        drinkQtyEl.value = state.selectedDrinkQty;
        renderCart();
      }
    });

    addExtraDrinkBtn.addEventListener("click", () => {
      const drinkId = drinkSelectEl.value;
      if (!drinkId) return;
      const drink = allDrinksMap.get(drinkId);
      if (!drink) return;

      state.extraDrinks.push({
        uid: `drk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        id: drink.id,
        name: drink.name,
        price: drink.price,
        qty: state.selectedDrinkQty
      });

      // Reset select para que pueda escoger otra bebida si quiere
      state.selectedDrinkId = "";
      state.selectedDrinkQty = 1;
      drinkSelectEl.value = "";
      drinkQtyEl.value = "1";

      renderAddedDrinks();
      renderCart();
    });
  }

  function renderAddedDrinks() {
    if (state.extraDrinks.length === 0) {
      addedDrinksListEl.innerHTML = "";
      return;
    }

    addedDrinksListEl.innerHTML = state.extraDrinks
      .map(
        (d) => `
        <li class="added-drink-item">
          <span><strong>${d.qty}x</strong> ${d.name} (${formatMoney(d.price * d.qty)})</span>
          <button type="button" class="remove-btn" data-remove-drink="${d.uid}" aria-label="Quitar bebida">×</button>
        </li>`
      )
      .join("");

    addedDrinksListEl.querySelectorAll("[data-remove-drink]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.removeDrink;
        state.extraDrinks = state.extraDrinks.filter((d) => d.uid !== uid);
        renderAddedDrinks();
        renderCart();
      });
    });
  }

  function renderMenu(filterText = "") {
    const query = filterText.trim().toLowerCase();
    let totalRendered = 0;

    const sectionsHtml = MENU_CATEGORIES.map((cat) => {
      const filteredItems = cat.items.filter((item) => {
        if (!query) return true;
        return (
          item.name.toLowerCase().includes(query) ||
          cat.name.toLowerCase().includes(query)
        );
      });

      if (filteredItems.length === 0) return "";
      totalRendered += filteredItems.length;

      const cardsHtml = filteredItems
        .map((item) => {
          const entry = state.menuCart[item.id] || {
            qty: 0,
            option: item.options ? item.options[0] : ""
          };
          const subtotal = entry.qty * item.price;

          const optionHtml = item.options
            ? `
            <div class="item-option-wrap">
              <label for="opt-${item.id}">${item.optionLabel || "Opción"}</label>
              <select id="opt-${item.id}" data-item-option="${item.id}">
                ${item.options
                  .map(
                    (opt) =>
                      `<option value="${opt}"${entry.option === opt ? " selected" : ""}>${opt}</option>`
                  )
                  .join("")}
              </select>
            </div>`
            : "";

          return `
          <article class="item-card${entry.qty > 0 ? " selected" : ""}" data-card-id="${item.id}">
            <div class="item-img-wrap">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="price-badge">${formatMoney(item.price)}</span>
            </div>
            <div class="item-body">
              <h3 class="item-name">${item.name}</h3>
              ${optionHtml}
              <div class="item-footer">
                <span class="item-subtotal" data-subtotal-id="${item.id}">
                  ${subtotal > 0 ? `Subtotal: ${formatMoney(subtotal)}` : ""}
                </span>
                <div class="stepper">
                  <button type="button" class="step-btn" data-action="dec" data-item-id="${item.id}" aria-label="Quitar ${item.name}">−</button>
                  <input type="number" min="0" max="50" value="${entry.qty}" data-qty-input="${item.id}" aria-label="Cantidad de ${item.name}" />
                  <button type="button" class="step-btn" data-action="inc" data-item-id="${item.id}" aria-label="Agregar ${item.name}">+</button>
                </div>
              </div>
            </div>
          </article>`;
        })
        .join("");

      return `
      <section class="menu-section" id="sec-${cat.id}">
        <div class="section-header">
          <div>
            <h2>${cat.name}</h2>
            <p class="section-sub">${cat.subtitle}</p>
          </div>
        </div>
        <div class="menu-grid">${cardsHtml}</div>
      </section>`;
    }).join("");

    if (totalRendered === 0) {
      menuContainerEl.innerHTML = `<div class="no-results">No encontramos platillos con "<strong>${filterText}</strong>".</div>`;
    } else {
      menuContainerEl.innerHTML = sectionsHtml;
    }
  }

  function updateItemQuantity(itemId, newQty) {
    const item = allMenuItemsMap.get(itemId);
    if (!item) return;

    const qty = Math.max(0, Math.min(50, Number(newQty) || 0));
    const currentOpt =
      state.menuCart[itemId]?.option ||
      document.querySelector(`[data-item-option="${itemId}"]`)?.value ||
      (item.options ? item.options[0] : "");

    if (qty === 0) {
      delete state.menuCart[itemId];
    } else {
      state.menuCart[itemId] = { qty, option: currentOpt };
    }

    // Update card UI in place without re-rendering whole grid
    const card = document.querySelector(`[data-card-id="${itemId}"]`);
    if (card) {
      card.classList.toggle("selected", qty > 0);
      const input = card.querySelector(`[data-qty-input="${itemId}"]`);
      if (input) input.value = qty;
      const subEl = card.querySelector(`[data-subtotal-id="${itemId}"]`);
      if (subEl) subEl.textContent = qty > 0 ? `Subtotal: ${formatMoney(qty * item.price)}` : "";
    }

    renderCart();
  }

  function bindMenuEvents() {
    menuContainerEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".step-btn");
      if (!btn) return;
      const itemId = btn.dataset.itemId;
      const current = state.menuCart[itemId]?.qty || 0;
      const next = btn.dataset.action === "inc" ? current + 1 : current - 1;
      updateItemQuantity(itemId, next);
    });

    menuContainerEl.addEventListener("change", (e) => {
      if (e.target.matches("[data-qty-input]")) {
        updateItemQuantity(e.target.dataset.qtyInput, e.target.value);
      }
      if (e.target.matches("[data-item-option]")) {
        const itemId = e.target.dataset.itemOption;
        if (state.menuCart[itemId]) {
          state.menuCart[itemId].option = e.target.value;
          renderCart();
        }
      }
    });

    menuSearchEl.addEventListener("input", () => {
      renderMenu(menuSearchEl.value);
    });
  }

  function buildOrderSummary() {
    const foodLines = [];
    const drinkLines = [];
    const cartDisplay = [];
    let total = 0;
    let count = 0;

    // 1. Menú normal
    Object.entries(state.menuCart).forEach(([itemId, entry]) => {
      const item = allMenuItemsMap.get(itemId);
      if (!item || entry.qty <= 0) return;
      const sub = item.price * entry.qty;
      const label = entry.option ? `${item.name} (${entry.option})` : item.name;
      foodLines.push(`${entry.qty}x ${label} ($${sub})`);
      cartDisplay.push({
        label: `${entry.qty}x ${label}`,
        subtotal: sub,
        removeType: "menu",
        removeKey: itemId
      });
      total += sub;
      count += entry.qty;
    });

    // 2. Carne desde $50
    state.carne50Items.forEach((c) => {
      const label = `Carne de ${c.meat} ($${c.amount})`;
      foodLines.push(label);
      cartDisplay.push({
        label,
        subtotal: c.amount,
        removeType: "carne50",
        removeKey: c.uid
      });
      total += c.amount;
      count += 1;
    });

    // 3. Bebidas agregadas a la lista
    state.extraDrinks.forEach((d) => {
      const sub = d.price * d.qty;
      drinkLines.push(`${d.qty}x ${d.name} ($${sub})`);
      cartDisplay.push({
        label: `${d.qty}x ${d.name}`,
        subtotal: sub,
        removeType: "extraDrink",
        removeKey: d.uid
      });
      total += sub;
      count += d.qty;
    });

    // 4. Bebida seleccionada en el <select> principal
    if (state.selectedDrinkId) {
      const drink = allDrinksMap.get(state.selectedDrinkId);
      if (drink) {
        const sub = drink.price * state.selectedDrinkQty;
        drinkLines.push(`${state.selectedDrinkQty}x ${drink.name} ($${sub})`);
        cartDisplay.push({
          label: `${state.selectedDrinkQty}x ${drink.name}`,
          subtotal: sub,
          removeType: "mainDrink",
          removeKey: drink.id
        });
        total += sub;
        count += state.selectedDrinkQty;
      }
    }

    return { foodLines, drinkLines, cartDisplay, total, count };
  }

  function renderCart() {
    const { cartDisplay, total, count } = buildOrderSummary();

    cartCountEl.textContent = `${count} ${count === 1 ? "artículo" : "artículos"}`;
    grandTotalEl.textContent = `${formatMoney(total)} MXN`;
    headerTotalAmountEl.textContent = formatMoney(total);
    mobileItemCountEl.textContent = `${count} ${count === 1 ? "artículo" : "artículos"}`;
    mobileTotalEl.textContent = `${formatMoney(total)} MXN`;

    if (cartDisplay.length === 0) {
      cartItemsEl.innerHTML = `<li class="cart-empty">Todavía no seleccionas nada del menú.</li>`;
      return;
    }

    cartItemsEl.innerHTML = cartDisplay
      .map(
        (line) => `
        <li class="cart-line">
          <span>${line.label}</span>
          <span class="cart-line-right">
            <strong>${formatMoney(line.subtotal)}</strong>
            <button type="button" class="remove-btn" data-remove-type="${line.removeType}" data-remove-key="${line.removeKey}" aria-label="Quitar">×</button>
          </span>
        </li>`
      )
      .join("");
  }

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-btn");
    if (!btn) return;
    const { removeType, removeKey } = btn.dataset;
    if (removeType === "menu") {
      updateItemQuantity(removeKey, 0);
    } else if (removeType === "carne50") {
      state.carne50Items = state.carne50Items.filter((c) => c.uid !== removeKey);
      renderCart();
    } else if (removeType === "extraDrink") {
      state.extraDrinks = state.extraDrinks.filter((d) => d.uid !== removeKey);
      renderAddedDrinks();
      renderCart();
    } else if (removeType === "mainDrink") {
      state.selectedDrinkId = "";
      state.selectedDrinkQty = 1;
      drinkSelectEl.value = "";
      drinkQtyEl.value = "1";
      renderCart();
    }
  });

  function resetOrder() {
    state.menuCart = {};
    state.carne50Items = [];
    state.extraDrinks = [];
    state.selectedDrinkId = "";
    state.selectedDrinkQty = 1;
    drinkSelectEl.value = "";
    drinkQtyEl.value = "1";
    orderNotesEl.value = "";
    hideAlert();
    renderAddedDrinks();
    renderMenu(menuSearchEl.value);
    renderCart();
  }

  clearOrderBtn.addEventListener("click", resetOrder);

  function getPreparationNotes() {
    const selectedChips = Array.from(
      document.querySelectorAll("#prepChips input:checked")
    ).map((el) => el.value);
    const extra = orderNotesEl.value.trim();
    return [...selectedChips, extra].filter(Boolean).join(", ");
  }

  orderFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAlert();

    const nombre = studentNameEl.value.trim();
    const { foodLines, drinkLines, total, count } = buildOrderSummary();

    if (!nombre) {
      showAlert("Por favor escribe tu nombre completo antes de enviar.");
      studentNameEl.focus();
      return;
    }

    if (count === 0) {
      showAlert("Selecciona al menos un platillo, carne o bebida del menú.");
      return;
    }

    const scriptUrl = window.LA_FLAMITA_CONFIG?.APPS_SCRIPT_URL || "";
    if (!scriptUrl || scriptUrl.includes("PEGA_AQUI")) {
      showAlert(
        "Falta conectar la URL de Google Apps Script en config.js. Revisa las instrucciones en README.md para activar el envío al Excel.",
        "warn"
      );
      return;
    }

    const payload = {
      nombre,
      comida: foodLines.length ? foodLines.join(" | ") : "Sin comida",
      bebidas: drinkLines.length ? drinkLines.join(" | ") : "Sin bebida",
      notas: getPreparationNotes() || "Sin notas",
      total
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando pedido...";

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      if (!response.ok && response.type !== "opaque") {
        throw new Error(`Error HTTP ${response.status}`);
      }

      modalDescEl.textContent = `Gracias ${nombre}, tu pedido ya quedó registrado en la lista del salón.`;
      modalSummaryEl.textContent =
        `Comida: ${payload.comida}\n` +
        `Bebidas: ${payload.bebidas}\n` +
        `Preparación: ${payload.notas}\n` +
        `Total a pagar: ${formatMoney(total)} MXN`;

      confirmModalEl.hidden = false;
      resetOrder();
      studentNameEl.value = "";
    } catch (err) {
      showAlert(
        "No se pudo enviar el pedido. Revisa tu conexión o que el Apps Script esté publicado para 'Cualquier persona'."
      );
      console.error(err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar mi pedido";
    }
  });

  closeModalBtn.addEventListener("click", () => {
    confirmModalEl.hidden = true;
  });

  // Inicialización
  initTabs();
  initCarne50();
  initDrinks();
  bindMenuEvents();
  renderMenu();
  renderCart();
})();
