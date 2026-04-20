const express = require('express');
const cors = require('cors');
const productosRouter = require('./routes/productos');

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());
app.use('/productos', productosRouter);

app.listen(PORT, () => {
  console.log(`✅ Service-Products corriendo en http://localhost:${PORT}`);
});
