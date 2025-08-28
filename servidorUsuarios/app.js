const express = require("express");
const app = express();

const PORT = 3200;

app.listen(PORT, () => {
    console.log(`Projeto 1 – Servidor de Usuários, porta ${PORT}`);
});
