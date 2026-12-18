// Lista de produtos
const products = [
 {
id: 1,
name: "Café",
description: "Expresso pequeno",
price: 50,
status: true,
category: "Drinks"
   },
   {
      id: 2,
      name: "Chá",
      description: "Chá verde",
      price: 80,
      status: true,
      category: "drinks"
   },
   {
 id: 3,
 name: "Capuccino",
 description: "expresso com leite",
 price: 70,
 status: true,
 category: "Drinks"
},
{
   id: 4,
   name: "Croissant",
   description: "croissant de chocolate",
price: 100,
status: true,
category: "pastries"
},
{
   id: 5,
   name: "sandwiche",
   description: "Sandwiche de presunto e queijo",
   price: 120,
   status: true,
   category: "food"
},
   ];

  export function getProducts() {
    return products;
   }
export function getProductByID(id) {
   return products.find((p) => p.id === id) || "_1";
}
