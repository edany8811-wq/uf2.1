// ==========================================================================
// Ficha 1 - O Servidor do Polidesportivo
// Experimentem: npm run dev e abram http://localhost:3000
// ==========================================================================

const aoo = express();
app.use(express.json());

app.get("/", (req, res) =>  {
    res.send("Bem-vindos ao Polidesportivo do Bairro!");
});
app.get("/horario",(req, res) => {
    res.send("Aberto todos os dias, das 8h às 22h.")
});
app.get("/campos", (req, res) => {
res.send("Relvado sintético, Futsal e Areia.")
})

app.listen(3000, () => {
    console.log("Polidesportivo a funcionar na porta 3000")
});