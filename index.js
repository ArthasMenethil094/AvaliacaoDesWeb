//criar API backend com node.js, seguindo os padroes de arquiterura apresentados em aula. A API será responsável pelo controle da movimentação de um estoque de produtos.
//ou seja, deverá realizar um CRUD do seguinte objeto(id, produto, tipo de movimentação(entrada ou saída), quantidade, responsável)


import express from 'express';
import db from './repository/index.js';
import cors from 'cors';
const app = express();
app.use(express.json());
app.use(cors());

function estoquePermaneceValido(movimentacoes) {
    const saldos = new Map();

    for (const movimentacao of movimentacoes) {
        const produto = String(movimentacao.produto || "")
            .trim()
            .toLocaleLowerCase("pt-BR");
        const tipo = String(movimentacao.tipoMovimentacao || "")
            .trim()
            .toUpperCase();
        const quantidade = Number(movimentacao.quantidade);

        if (!produto || !Number.isFinite(quantidade) || quantidade <= 0) {
            return false;
        }

        const saldoAtual = saldos.get(produto) || 0;

        if (tipo === "E" || tipo === "ENTRADA") {
            saldos.set(produto, saldoAtual + quantidade);
        } else if (tipo === "S" || tipo === "SAIDA" || tipo === "SAÍDA") {
            if (quantidade > saldoAtual) return false;
            saldos.set(produto, saldoAtual - quantidade);
        } else {
            return false;
        }
    }

    return true;
}
app.get('/', (req, res) => {
    res.send("API de Controle de Estoque de Produtos")
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})


app.post("/api/movimentacoes", (req, res) => {
    
    const { id, produto, tipoMovimentacao, quantidade, responsavel } = req.body

 
    if (!id || !produto || !tipoMovimentacao || !quantidade || !responsavel) {
        //avisar q é para enviar tudo
        res.send({ message: "Falta informação" })
        return
    }
    //cadastrar
    db.push({ id, produto, tipoMovimentacao, quantidade, responsavel })
    res.send({ message: "Movimentação cadastrada com sucesso!" })
})
app.get("/api/movimentacoes", (req, res) => {
    res.status(200).send({ message: "Movimentações encontradas", db })
})

app.get("/api/movimentacoes/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id)) {
        res.status(400).send({ message: "ID inválido" })
        return
    }

    const movimentacao = db.find(it => it.id === id)

    if (!movimentacao) {
        res.status(404).send({ message: "Movimentação não encontrada!" })
        return
    }

    res.status(200).send({ message: "Movimentação encontrada", movimentacao })
})


 app.put("/api/movimentacoes/:id", (req, res) => {
    const { produto, tipoMovimentacao, quantidade, responsavel } = req.body
    const id = Number(req.params.id)
    const movimentacao = db.find(it => it.id === id)

if (!Number.isInteger(id)) {
    res.status(400).send({ message: "ID inválido" })
    return
}

if (!movimentacao) {
    res.status(404).send({ message: "Movimentação não encontrada!" })
    return;
}

if (!produto || !tipoMovimentacao || !quantidade || !responsavel) {
    res.status(400).send({ message: "Falta de informação" })
    return
}
 
   movimentacao.produto = produto;
   movimentacao.tipoMovimentacao = tipoMovimentacao;
   movimentacao.quantidade = quantidade;
   movimentacao.responsavel = responsavel;

   res.send({message: "Movimentação alterada com sucesso!"});
 });



app.delete("/api/movimentacoes/:id", (req, res) => {
    const id = Number(req.params.id)

    const index = db.findIndex(it => it.id === id)

    if(index === -1) {
        res.status(404).send({message: "Movimentação não encontrada"})
        return
    }

    db.splice(index, 1)

    res.send({message: "Movimentação deletada com sucesso!"})

 })