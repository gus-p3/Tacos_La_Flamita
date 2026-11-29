const OTHER_MEAT_OPTIONS = [
  "Pastor",
  "Bistec",
  "Chorizo",
  "Chuleta (puerco)",
  "Pollo",
  "Costilla"
];

const CARNE_50_OPTIONS = [
  "Pastor",
  "Bistec",
  "Chorizo",
  "Chuleta (puerco)",
  "Pollo",
  "Campechano",
  "Combinado (bistec c/pastor)",
  "Costilla",
  "Arrachera"
];

const MENU_CATEGORIES = [
  {
    id: "tacos",
    name: "Tacos",
    subtitle: "Tacos individuales y por kilo",
    image: "assets/img/tacos-pastor.jpg",
    items: [
      { id: "taco-pastor", name: "Taco de Pastor", price: 11, image: "assets/img/tacos-pastor.jpg" },
      { id: "taco-pastor-queso", name: "Taco de Pastor c/queso", price: 15, image: "assets/img/tacos-pastor.jpg" },
      { id: "taco-pastor-harina", name: "Taco de Pastor en harina", price: 15, image: "assets/img/tacos-pastor.jpg" },
      { id: "taco-pastor-harina-queso", name: "Taco de Pastor en harina c/queso", price: 22, image: "assets/img/tacos-pastor.jpg" },
      { id: "kilo-pastor", name: "1 kilo de pastor", price: 340, image: "assets/img/tacos-pastor.jpg" }
    ]
  },
  {
    id: "ordenes-4",
    name: "Órdenes de 4 Tacos c/Papa",
    subtitle: "Incluye 4 tacos y papa asada",
    image: "assets/img/orden-tacos.jpg",
    items: [
      { id: "ord4-pastor", name: "Orden Pastor", price: 80, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-chorizo", name: "Orden Chorizo", price: 80, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-chuleta", name: "Orden Chuleta (puerco)", price: 80, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-bistec-nopal", name: "Orden Bistec c/nopal", price: 80, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-campechano", name: "Orden Campechano", price: 85, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-combinado", name: "Orden Combinado (bistec con pastor)", price: 85, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-pollo", name: "Orden Pollo", price: 85, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-bistec", name: "Orden Bistec", price: 85, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-costilla", name: "Orden Costilla", price: 90, image: "assets/img/orden-tacos.jpg" },
      { id: "ord4-arrachera-otra", name: "Orden Arrachera c/otra carne", price: 95, image: "assets/img/orden-tacos.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "ord4-arrachera", name: "Orden Arrachera", price: 120, image: "assets/img/orden-tacos.jpg" }
    ]
  },
  {
    id: "ordenes-queso",
    name: "Órdenes c/Queso y Papa",
    subtitle: "Con queso fundido y papa asada",
    image: "assets/img/orden-queso.jpg",
    items: [
      { id: "ordq-pastor", name: "Orden c/Queso Pastor", price: 90, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-chorizo", name: "Orden c/Queso Chorizo", price: 90, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-chuleta", name: "Orden c/Queso Chuleta (puerco)", price: 90, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-bistec-nopal", name: "Orden c/Queso Bistec c/nopal", price: 90, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-campechano", name: "Orden c/Queso Campechano", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-combinado", name: "Orden c/Queso Combinado (bistec con pastor)", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-pollo", name: "Orden c/Queso Pollo", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-bistec", name: "Orden c/Queso Bistec", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-pastor-champinon", name: "Orden c/Queso Pastor champiñón", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-chuleta-tocino", name: "Orden c/Queso Chuleta tocino", price: 95, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-costilla", name: "Orden c/Queso Costilla", price: 100, image: "assets/img/orden-queso.jpg" },
      { id: "ordq-arrachera-otra", name: "Orden c/Queso Arrachera c/otra carne", price: 105, image: "assets/img/orden-queso.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "ordq-arrachera", name: "Orden c/Queso Arrachera", price: 130, image: "assets/img/orden-queso.jpg" }
    ]
  },
  {
    id: "alambres",
    name: "Alambres con Queso",
    subtitle: "Preparados al momento con queso",
    image: "assets/img/alambre.jpg",
    items: [
      { id: "alam-pastor", name: "Alambre pastor", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-bistec", name: "Alambre bistec", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-chuleta", name: "Alambre chuleta (de puerco)", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-pollo", name: "Alambre pollo", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-combinado", name: "Alambre combinado", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-campechano", name: "Alambre campechano", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-hawaiano", name: "Alambre hawaiano", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-especial", name: "Alambre especial", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-costilla", name: "Alambre de costilla", price: 110, image: "assets/img/alambre.jpg" },
      { id: "alam-arrachera-otra", name: "Alambre arrachera con otra carne", price: 130, image: "assets/img/alambre.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "alam-arrachera", name: "Alambre arrachera", price: 160, image: "assets/img/alambre.jpg" }
    ]
  },
  {
    id: "sincronizadas",
    name: "Sincronizadas",
    subtitle: "En tortilla de harina con queso",
    image: "assets/img/sincronizada.jpg",
    items: [
      { id: "sinc-pastor", name: "Sinc. c/pastor", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-bistec", name: "Sinc. c/bistec", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-chorizo", name: "Sinc. c/chorizo", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-pollo", name: "Sinc. c/pollo", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-champinones", name: "Sinc. c/champiñones", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-hawaiana", name: "Sinc. hawaiana (pastor c/piña)", price: 60, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-costilla", name: "Sinc. c/costilla", price: 65, image: "assets/img/sincronizada.jpg" },
      { id: "sinc-arrachera", name: "Sinc. c/arrachera", price: 95, image: "assets/img/sincronizada.jpg" }
    ]
  },
  {
    id: "quesos-fundidos",
    name: "Quesos Fundidos",
    subtitle: "Acompañados de tortillas",
    image: "assets/img/queso-fundido.jpg",
    items: [
      { id: "qf-sencillo", name: "Queso fundido sencillo", price: 55, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-chorizo", name: "Queso c/chorizo", price: 70, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-champinones", name: "Queso c/champiñones", price: 70, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-combinado", name: "Queso combinado (pastor c/bistec)", price: 70, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-pastor", name: "Queso c/pastor", price: 70, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-costilla", name: "Queso c/costilla", price: 75, image: "assets/img/queso-fundido.jpg" },
      { id: "qf-arrachera-otra", name: "Queso c/arrachera y otra carne", price: 90, image: "assets/img/queso-fundido.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "qf-arrachera", name: "Queso c/arrachera", price: 100, image: "assets/img/queso-fundido.jpg" }
    ]
  },
  {
    id: "especialidades",
    name: "Especialidades",
    subtitle: "Platillos de la casa, volcanes y gringas",
    image: "assets/img/especialidades.jpg",
    items: [
      { id: "esp-arrachera-asada", name: "Arrachera asada c/ensalada", price: 200, image: "assets/img/especialidades.jpg" },
      { id: "esp-bistec-asado", name: "Bistec asado c/ensalada", price: 130, image: "assets/img/especialidades.jpg" },
      { id: "esp-chuleta-res", name: "Chuleta de res asada c/ensalada", price: 135, image: "assets/img/especialidades.jpg" },
      { id: "esp-pollo-asado", name: "Pollo asado c/ensalada", price: 130, image: "assets/img/especialidades.jpg" },
      { id: "esp-taconazo", name: "Taconazo", price: 130, image: "assets/img/especialidades.jpg" },
      { id: "esp-herradura", name: "Herradura especial", price: 130, image: "assets/img/especialidades.jpg" },
      { id: "esp-flama", name: "Flama especial", price: 130, image: "assets/img/especialidades.jpg" },
      { id: "esp-flamita", name: "Flamita especial", price: 110, image: "assets/img/especialidades.jpg" },
      { id: "esp-hawaiana-pastor", name: "Hawaiana de pastor", price: 110, image: "assets/img/especialidades.jpg" },
      { id: "esp-hawaiana-chuleta", name: "Hawaiana de chuleta (puerco)", price: 110, image: "assets/img/especialidades.jpg" },
      { id: "esp-vegetariana", name: "Vegetariana", price: 90, image: "assets/img/especialidades.jpg" },
      { id: "esp-chuleta-brava", name: "Chuleta brava", price: 110, image: "assets/img/especialidades.jpg" },
      { id: "esp-volcan", name: "Orden de volcán", price: 85, image: "assets/img/especialidades.jpg", optionLabel: "Carne", options: ["Pastor", "Bistec", "Pollo", "Costilla", "Campechano"] },
      { id: "esp-volcan-arrachera", name: "Orden de volcán de arrachera", price: 120, image: "assets/img/especialidades.jpg" },
      { id: "esp-gringa", name: "Gringa", price: 50, image: "assets/img/especialidades.jpg", optionLabel: "Carne", options: ["Pastor", "Bistec", "Costilla", "Campechano"] },
      { id: "esp-gringa-arrachera", name: "Gringa de arrachera", price: 85, image: "assets/img/especialidades.jpg" }
    ]
  },
  {
    id: "quesadillas",
    name: "Quesadillas",
    subtitle: "Calientitas al momento",
    image: "assets/img/quesadillas.jpg",
    items: [
      { id: "ques-sencilla", name: "Quesadilla Sencilla", price: 17, image: "assets/img/quesadillas.jpg" },
      { id: "ques-carne", name: "Quesadilla de carne", price: 30, image: "assets/img/quesadillas.jpg", optionLabel: "Ingrediente", options: ["Pastor", "Bistec", "Chuleta", "Chorizo", "Champiñón", "Pollo", "Campechano"] },
      { id: "ques-costilla", name: "Quesadilla de Costilla", price: 32, image: "assets/img/quesadillas.jpg" },
      { id: "ques-arrachera-otra", name: "Quesadilla Arrachera c/otra carne", price: 42, image: "assets/img/quesadillas.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "ques-arrachera", name: "Quesadilla de Arrachera", price: 48, image: "assets/img/quesadillas.jpg" }
    ]
  },
  {
    id: "huaraches-tortas",
    name: "Huaraches y Tortas",
    subtitle: "Bien servidos y al momento",
    image: "assets/img/huarache.jpg",
    items: [
      { id: "huar-normal", name: "Huarache", price: 75, image: "assets/img/huarache.jpg", optionLabel: "Carne", options: ["Pastor", "Bistec", "Chorizo", "Campechano", "Pollo"] },
      { id: "huar-costilla", name: "Huarache c/costilla", price: 85, image: "assets/img/huarache.jpg" },
      { id: "huar-arrachera", name: "Huarache c/arrachera", price: 100, image: "assets/img/huarache.jpg" },
      { id: "torta-normal", name: "Torta", price: 60, image: "assets/img/torta.jpg", optionLabel: "Carne", options: ["Pastor", "Bistec", "Chorizo", "Costilla", "Pollo", "Campechano", "Combinado (bistec c/pastor)"] },
      { id: "torta-arrachera-otra", name: "Torta de arrachera c/otra carne", price: 80, image: "assets/img/torta.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "torta-arrachera", name: "Torta de arrachera", price: 90, image: "assets/img/torta.jpg" }
    ]
  },
  {
    id: "papas-rellenas",
    name: "Papas Rellenas",
    subtitle: "Papas al horno rellenas",
    image: "assets/img/papa-rellena.jpg",
    items: [
      { id: "papa-mantequilla", name: "Papa c/mantequilla", price: 27, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-queso", name: "Papa c/queso", price: 55, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-pastor", name: "Papa c/pastor y queso", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-bistec", name: "Papa c/bistec y queso", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-chorizo", name: "Papa c/chorizo y queso", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-champinones", name: "Papa c/champiñones y queso", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-combinada", name: "Papa combinada c/queso", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-hawaiana", name: "Papa hawaiana", price: 85, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-costilla", name: "Papa c/costilla y queso", price: 90, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-especial", name: "Papa especial", price: 90, image: "assets/img/papa-rellena.jpg" },
      { id: "papa-arrachera-otra", name: "Papa de arrachera c/otra carne y queso", price: 90, image: "assets/img/papa-rellena.jpg", optionLabel: "Otra carne", options: OTHER_MEAT_OPTIONS },
      { id: "papa-arrachera", name: "Papa c/arrachera y queso", price: 110, image: "assets/img/papa-rellena.jpg" }
    ]
  },
  {
    id: "extras",
    name: "Orden Extra",
    subtitle: "Complementos para tu orden",
    image: "assets/img/extras.jpg",
    items: [
      { id: "ext-nopalitos", name: "Orden de nopalitos", price: 30, image: "assets/img/extras.jpg" },
      { id: "ext-cebollitas", name: "Cebollitas", price: 25, image: "assets/img/extras.jpg" },
      { id: "ext-cebollitas-esp", name: "Cebollitas especiales", price: 35, image: "assets/img/extras.jpg" },
      { id: "ext-frijoles", name: "Frijoles Charro", price: 30, image: "assets/img/extras.jpg" },
      { id: "ext-tortillas-harina", name: "Orden de tortilla de harina 5 pzas", price: 10, image: "assets/img/extras.jpg" }
    ]
  }
];

const DRINK_GROUPS = [
  {
    group: "Refrescos",
    items: [
      { id: "beb-coca-600", name: "Coca-Cola 600ml", price: 30 },
      { id: "beb-coca-lata", name: "Coca-Cola lata", price: 30 },
      { id: "beb-coca-sin-azucar", name: "Coca-Cola sin azúcar 355ml", price: 20 },
      { id: "beb-coca-vidrio", name: "Coca-Cola de vidrio", price: 25 },
      { id: "beb-fanta-vidrio", name: "Fanta de vidrio", price: 25 },
      { id: "beb-mundet-vidrio", name: "Mundet de vidrio", price: 25 },
      { id: "beb-sprite-vidrio", name: "Sprite de vidrio", price: 25 },
      { id: "beb-fresca-vidrio", name: "Fresca de vidrio", price: 25 }
    ]
  },
  {
    group: "Jugos y Aguas Embotelladas",
    items: [
      { id: "beb-jugo-valle", name: "Jugo del Valle", price: 30 },
      { id: "beb-agua-ciel", name: "Agua Ciel", price: 20 },
      { id: "beb-agua-mineral", name: "Agua mineral 600ml", price: 28 }
    ]
  },
  {
    group: "Aguas Frescas (Horchata / Jamaica / Piña)",
    items: [
      { id: "beb-agua-medio-horchata", name: "Agua de ½ litro - Horchata", price: 25 },
      { id: "beb-agua-medio-jamaica", name: "Agua de ½ litro - Jamaica", price: 25 },
      { id: "beb-agua-medio-pina", name: "Agua de ½ litro - Piña", price: 25 },
      { id: "beb-agua-litro-horchata", name: "Agua de litro - Horchata", price: 50 },
      { id: "beb-agua-litro-jamaica", name: "Agua de litro - Jamaica", price: 50 },
      { id: "beb-agua-litro-pina", name: "Agua de litro - Piña", price: 50 },
      { id: "beb-jarra-horchata", name: "Jarra de agua - Horchata", price: 80 },
      { id: "beb-jarra-jamaica", name: "Jarra de agua - Jamaica", price: 80 },
      { id: "beb-jarra-pina", name: "Jarra de agua - Piña", price: 80 }
    ]
  },
  {
    group: "Bebidas Calientes",
    items: [
      { id: "beb-cafe-olla", name: "Café de olla / agua para Nescafé", price: 25 },
      { id: "beb-te-limon", name: "Té de Limón", price: 25 },
      { id: "beb-te-manzanilla", name: "Té de Manzanilla", price: 25 }
    ]
  }
];
