
// =================================
// CONSTRUIR EL MENÚ EN HTML
// =================================

async function renderMenu() {

    const container = document.getElementById("menu-container");

    // Evitar errores si esta función se ejecuta
    // en una página que no contiene el menú.
    if (!container) return;

    try {
        const response = await fetch("data/menu.json");

        if (!response.ok) {
            throw new Error("No se pudo cargar menu.json");
        }

        const menuData = await response.json();
    
    let menuHTML = "";

    menuData.forEach(category => {

        menuHTML += `
            <section class="menu-category">

                <div class="menu-category-heading">
                    <h2>${category.category}</h2>
                    <p>${category.description}</p>
                </div>

                ${category.note ? `
                    <p class="menu-category-note">
                        ${category.note}
                    </p>
                ` : ""}

                <div class="menu-dishes">
        `;

        category.dishes.forEach(dish => {

            menuHTML += `
                <article class="menu-dish">

                    <div class="dish-details">
                        <h3>${dish.name}</h3>

                        ${dish.description ? `
                            <p>${dish.description}</p>
                        ` : ""}

                        ${dish.portion ? `
                            <span class="dish-portion">
                                ${dish.portion}
                            </span>
                        ` : ""}
                    </div>

                    ${dish.price !== undefined ? `
                        <span class="menu-item-price">
                            ${dish.pricePrefix || ""}$${dish.price.toFixed(2)}
                        </span>
                    ` : ""}

                </article>
            `;

        });

        menuHTML += `
                </div>
            </section>
        `;

    });

        container.innerHTML = menuHTML;

    } catch (error) {
        console.error("Error al cargar el menú:", error);
        container.textContent = "No fue posible cargar el menú. Intenta más tarde.";
    }
}


// =================================
// MOSTRAR EL MENÚ AL CARGAR
// =================================

renderMenu();
