const express = require('express');
const cors = require('cors');
const usuariosRouter = require('./routes/usuarios');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use('/usuarios', usuariosRouter);

app.listen(PORT, () => {
  console.log(`✅ Service-Users corriendo en http://localhost:${PORT}`);
});
