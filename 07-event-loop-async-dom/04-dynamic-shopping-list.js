function initShoppingList() {
  const input = document.querySelector("#item-input");
  const addButton = document.querySelector("#add-btn");
  const list = document.querySelector("#shopping-list");

  if (!input || !addButton || !list) return;

  addButton.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;
    span.className = "item-text";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";

    li.append(span, deleteBtn);
    list.appendChild(li);

    input.value = "";
    input.focus();
  });

  // Event Delegation: един listener управлява всички текущи и бъдещи елементи
  list.addEventListener("click", (event) => {
    const target = event.target;

    if (target.classList.contains("delete-btn")) {
      target.closest("li")?.remove();
    } else if (target.classList.contains("item-text")) {
      target.classList.toggle("completed");
    }
  });
}

// Инициализация при зареден DOM:
if (typeof document !== "undefined") {
  initShoppingList();
}
