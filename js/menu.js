
// =================================
// NORTE BRAVO - DATOS DEL MENÚ
// =================================

const menuData = [

    // ---------------------------------
    // ENTRADAS
    // ---------------------------------

    {
        category: "Entradas",
        description: "Para comenzar y compartir.",
        dishes: [
            {
                name: "Queso fundido",
                description: "Queso derretido al punto, servido caliente para compartir.",
                price: 160
            },
            {
                name: "Queso fundido con chorizo",
                description: "Queso fundido acompañado de chorizo dorado a la parrilla.",
                price: 190
            },
            {
                name: "Guacamole de la casa",
                description: "Aguacate fresco preparado al momento, con el toque de la casa.",
                price: 130
            },
            {
                name: "Tuétanos a la parrilla",
                description: "Tuétanos asados al fuego, de textura suave y sabor intenso.",
                price: 230
            },
            {
                name: "Chorizo argentino",
                description: "Chorizo dorado a la parrilla, jugoso y lleno de carácter.",
                price: 180
            }
        ]
    },

    // ---------------------------------
    // ENSALADAS
    // ---------------------------------

    {
        category: "Ensaladas",
        description: "Frescura para acompañar el fuego.",
        dishes: [
            {
                name: "César",
                description: "Lechuga fresca, aderezo César, queso parmesano y crotones.",
                price: 160
            },
            {
                name: "Norte Bravo",
                description: "Mezcla de hojas, tomate, aguacate y aderezo de la casa.",
                price: 190
            },
            {
                name: "Ensalada con pollo a la parrilla",
                description: "Vegetales frescos acompañados de pollo recién asado.",
                price: 210
            }
        ]
    },

    // ---------------------------------
    // CORTES DE LA CASA
    // ---------------------------------

    {
        category: "Cortes de la casa",
        description: "El protagonista de nuestra parrilla.",
        note: "Todos nuestros cortes se sirven con una guarnición a elegir, chimichurri y salsa de la casa. Pesos en crudo.",
        dishes: [
            {
                name: "Ribeye",
                portion: "300 g",
                description: "Gran marmoleo, textura suave y sabor profundo a la parrilla.",
                price: 420
            },
            {
                name: "New York",
                portion: "300 g",
                description: "Corte de textura firme y sabor intenso, sellado al fuego.",
                price: 390
            },
            {
                name: "Sirloin",
                portion: "300 g",
                description: "Corte magro y sabroso, de carácter tradicional.",
                price: 290
            },
            {
                name: "Arrachera",
                portion: "300 g",
                description: "Corte marinado, jugoso y lleno de sabor.",
                price: 320
            }
        ]
    },

    // ---------------------------------
    // GUARNICIONES INCLUIDAS
    // ---------------------------------

    {
        category: "Guarniciones",
        description: "Elige el acompañamiento de tu corte.",
        note: "Una guarnición incluida por corte individual. Las parrilladas incluyen guarniciones al centro de la mesa para compartir.",
        dishes: [
            {
                name: "Papa al horno",
                description: "Papa horneada, suave por dentro."
            },
            {
                name: "Papas a la francesa",
                description: "Papas doradas y crujientes."
            },
            {
                name: "Vegetales a la parrilla",
                description: "Vegetales frescos preparados al fuego."
            },
            {
                name: "Frijoles charros",
                description: "Preparación tradicional de la casa."
            }
        ]
    },

    // ---------------------------------
    // TÉRMINOS DE COCCIÓN
    // ---------------------------------

    {
        category: "Términos de cocción",
        description: "Elige el punto de tu corte.",
        dishes: [
            {
                name: "Inglés",
                description: "Centro rojo y muy jugoso."
            },
            {
                name: "Medio rojo",
                description: "Centro rojo, con el exterior más cocido."
            },
            {
                name: "Medio",
                description: "Centro rosado."
            },
            {
                name: "Tres cuartos",
                description: "Centro ligeramente rosado."
            },
            {
                name: "Bien cocido",
                description: "Sin centro rosado."
            }
        ]
    },

    // ---------------------------------
    // ESPECIALIDADES DE PARRILLA
    // ---------------------------------

    {
        category: "Especialidades de parrilla",
        description: "El fuego sabe mejor cuando se comparte.",
        note: "Las parrilladas incluyen 400 g de carne por persona y guarniciones servidas al centro de la mesa.",
        dishes: [
            {
                name: "Costillas BBQ",
                description: "Costillas de cerdo bañadas en nuestra salsa BBQ especial de la casa.",
                price: 320
            },
            {
                name: "Fajitas de res",
                description: "Tiras de res a la parrilla con pimientos y cebolla.",
                price: 290
            },
            {
                name: "Parrillada Norte Bravo",
                portion: "2 personas · 800 g de carne",
                description: "Arrachera, sirloin, chorizo argentino y cebollitas cambray. Incluye dos guarniciones.",
                price: 690
            },
            {
                name: "Gran Parrillada",
                portion: "4 personas · 1,600 g de carne",
                description: "Arrachera, sirloin, costillas BBQ y chorizo argentino. Incluye cuatro guarniciones.",
                price: 1190
            }
        ]
    },

    // ---------------------------------
    // POSTRES
    // ---------------------------------

    {
        category: "Postres",
        description: "Un dulce final para la mesa.",
        dishes: [
            {
                name: "Flan de la casa",
                description: "Flan tradicional de textura suave, acompañado de caramelo.",
                price: 95
            },
            {
                name: "Cheesecake",
                description: "Cremoso pastel de queso con una base crujiente.",
                price: 120
            },
            {
                name: "Brownie con helado",
                description: "Brownie de chocolate servido con una porción de helado.",
                price: 130
            }
        ]
    },

    // ---------------------------------
    // BEBIDAS SIN ALCOHOL
    // ---------------------------------

    {
        category: "Bebidas",
        description: "Para acompañar cada momento.",
        dishes: [
            {
                name: "Refresco",
                price: 45
            },
            {
                name: "Agua natural",
                price: 30
            },
            {
                name: "Limonada natural",
                price: 55
            },
            {
                name: "Naranjada",
                price: 55
            },
            {
                name: "Agua fresca del día",
                price: 45
            },
            {
                name: "Café americano",
                price: 40
            }
        ]
    },

    // ---------------------------------
    // CERVEZAS
    // ---------------------------------

    {
        category: "Cervezas",
        description: "Una clásica compañera de la parrilla.",
        dishes: [
            {
                name: "Cerveza nacional",
                price: 55
            },
            {
                name: "Cerveza importada",
                price: 75
            }
        ]
    },

    // ---------------------------------
    // VINOS
    // ---------------------------------

    {
        category: "Vinos",
        description: "Una selección para acompañar nuestros cortes.",
        dishes: [
            {
                name: "Vino tinto por copa",
                price: 140
            },
            {
                name: "Vino blanco por copa",
                price: 130
            },
            {
                name: "Botella de vino tinto",
                description: "Selección de la casa.",
                price: 650,
                pricePrefix: "Desde "
            },
            {
                name: "Botella de vino blanco",
                description: "Selección de la casa.",
                price: 600,
                pricePrefix: "Desde "
            }
        ]
    },

    // ---------------------------------
    // COCTELERÍA
    // ---------------------------------

    {
        category: "Coctelería",
        description: "Clásicos preparados al momento.",
        dishes: [
            {
                name: "Margarita",
                price: 130
            },
            {
                name: "Paloma",
                price: 120
            },
            {
                name: "Carajillo",
                price: 150
            }
        ]
    },

    // ---------------------------------
    // PEQUEÑOS BRAVOS
    // ---------------------------------

    {
        category: "Pequeños Bravos",
        description: "Grandes sabores para los más pequeños.",
        dishes: [
            {
                name: "Mini hamburguesa con papas",
                description: "Hamburguesa de carne acompañada de papas a la francesa.",
                price: 145
            },
            {
                name: "Tiras de pollo empanizadas",
                description: "Tiras de pollo crujientes, servidas con papas.",
                price: 135
            },
            {
                name: "Mini sirloin con papas",
                description: "Porción de sirloin a la parrilla, acompañada de papas.",
                price: 175
            }
        ]
    }

];


// =================================
// CONSTRUIR EL MENÚ EN HTML
// =================================

function renderMenu() {

    const container = document.getElementById("menu-container");

    // Evitar errores si esta función se ejecuta
    // en una página que no contiene el menú.
    if (!container) return;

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
}


// =================================
// MOSTRAR EL MENÚ AL CARGAR
// =================================

renderMenu();
