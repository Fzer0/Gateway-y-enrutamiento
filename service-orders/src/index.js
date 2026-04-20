const express = require('express');
const cors = require('cors');
const ordenesRouter = require('./routes/ordenes');

const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());
app.use('/ordenes', ordenesRouter);

app.listen(PORT, () => {
  console.log(`✅ Service-Orders corriendo en http://localhost:${PORT}`);
});
