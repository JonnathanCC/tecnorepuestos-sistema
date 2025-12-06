const express = require("express");
const app = express();

app.use(express.json());


app.use("/api/productos", require("./routes/productos.routes"));
app.use("/api/compras", require("./routes/compras.routes"));
app.use("/api/ventas", require("./routes/ventas.routes"));

app.get("/", (req, res) => {
    res.send("API de TecnoRepuestos funcionando (estructura inicial)");
});


app.listen(3000, () => {
    console.log("Servidor inicial corriendo en puerto 3000");
});

module.exports = app;
