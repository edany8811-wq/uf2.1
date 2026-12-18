import express from "express";
import { getProductByID, getProducts } from "./data/menu.js";
import { readIntegerID, validateProduct } from "./utils/input-validator.js"; 


 const app = express();
 app.use(express.json());      

 app.get("/", (req, res) => {
    res.send("Bem-vindo ao nosso café!");
 })
    app.get("/menu",(req, res) => {
      res.send("Menu do café");
    });



 app.get("/produtos", (req, res) => {
const products = getProducts();
 res.send({products});
 });

 app.get("/produtos/:id", (req, res) => {
   const id = readIntegerID(req.params.id);

   if (!id){
      res.status(400).send({error: "id iválido!"});
      return; // adicone um return para parar a execução
   }

const product = getProductByID(id);

if (!product || product === "-1"){
   res.status(404).send({error:"produto nao encontrado"});
   return; 
}
res.status(200).send({product});
 });


app.post("/produtos", (req, res) =>{
  const newProduct = req.body;
  /* n
  newProduct ={
  "name": "bolo de bolacha"
  "category":  "sobremesa",
  "price": 2.95,
  "description": "delicioso bolo de bolacha"
  }
  */
const errors = validateProduct(newProduct);

if (errors.length > 0) {
   res.status(400).send({errors});
   return;
}


  const products = getProducts();
  products.push(newProduct)
  res.json({products});
});
  app.listen(8080, () => {
    console.log("servidor a funcionar na porta 8080")
 });
 /*
 spot: {
 id: interger
 designation: string
 nun_seats: string
 status: stri

 }
 */