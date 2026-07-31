const express = require("express");
const router = express.Router();

// Rota inicial - Renderiza a página com valores vazios
router.get("/", (req, res) => {
    res.render("pages/index", { "resultado": null, "valores": { "salario": "Digite o salário atual" } });
});

// Rota que processa o reajuste
router.post("/reajuste", (req, res) => {
    let salarioAtual = parseFloat(req.body.salario);
    let percentual = 0;

    // Lógica do reajuste conforme o enunciado
    if (salarioAtual <= 1400) {
        percentual = 15;
    } else if (salarioAtual <= 4500) {
        percentual = 10;
    } else if (salarioAtual <= 10000) {
        percentual = 7.5;
    } else {
        percentual = 5;
    }

    // Cálculos necessários
    let valorAumento = salarioAtual * (percentual / 100);
    let novoSalario = salarioAtual + valorAumento;

    // Criando o objeto com todos os dados solicitados (itens a, b, c, d)
    let objJson = {
        "salarioAntes": salarioAtual.toFixed(2),
        "percentual": percentual,
        "valorAumento": valorAumento.toFixed(2),
        "novoSalario": novoSalario.toFixed(2)
    };

    // Retorna para a página com os resultados
    res.render("pages/index", { 
        "resultado": objJson, 
        "valores": { "salario": req.body.salario } 
    });
});

module.exports = router;