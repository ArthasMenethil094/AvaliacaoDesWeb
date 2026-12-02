//criar API backend com node.js, seguindo os padroes de arquiterura apresentados em aula. A API será responsável pelo controle da movimentação de um estoque de produtos.
//ou seja, deverá realizar um CRUD do seguinte objeto(id, produto, tipo de movimentação(entrada ou saída), quantidade, responsável)


const db = [
    {
        id: 1,
        produto: "arroz",
        tipoMovimentacao: "entrada",
        quantidade: 10,
        responsavel: "João",
    
        
    },
    {
        id: 2,
        produto: "Feijão",
        tipoMovimentacao: "entrada",
        quantidade: 5,
        responsavel: "Maria",

        
    },
    {
        id: 3,
        produto: "Batata Palha",
        tipoMovimentacao: "entrada",
        quantidade: 20,
        responsavel: "José",
       
    },
    {
        id: 4,
        produto: "Lentilha",
        tipoMovimentacao: "entrada",
        quantidade: 15,
        responsavel: "Ana",
    },
    {
        id: 5,
        produto: "Macarrão",
        tipoMovimentacao: "entrada",
        quantidade: 25,
        responsavel: "Carlos",
    }
]

export default db



