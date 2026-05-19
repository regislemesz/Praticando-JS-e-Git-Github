let nomeLanchonete = "Sorveteria Castelo";
const nomeCliente = "Régis";
let nomePedido = "Casquinha";
const preco = 5.00;
let quantidade = 3;
let valorTotal = 15.00;
let mensagem = "Pedido realizado com sucesso! Obrigado pela referência.";

console.log(`${nomeLanchonete}
Nome do Cliente: ${nomeCliente}
Pedido: ${nomePedido}
Preço: R$${preco * quantidade}.00
Quantidade: ${quantidade}
Total: R$${valorTotal}.00
${mensagem}`);