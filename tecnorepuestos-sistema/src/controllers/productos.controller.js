exports.listarProductos = (req, res) => {
    res.json({
        mensaje: "Listado de productos (pendiente implementación real)"
    });
};

exports.crearProducto = (req, res) => {
    const data = req.body;
    res.json({
        mensaje: "Producto registrado correctamente (estructura inicial)",
        data
    });
};
