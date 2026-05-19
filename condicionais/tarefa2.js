
// Nível Básico
// Exercício 1.
// let idade = prompt("Digite sua idade!");

// if(idade >= 18) {
//     alert("Vocé é maior idade!");
// }
// else{
//     alert("Você é menor de idade!")
// }

// Exercício 2.
// let numero = prompt("Digite um número: ");

// if(numero > 0) {
//     console.log("O número é positivo.");
// } else {
//     console.log("O número é negativo");
// }

// Exercício 3.
// let nota = prompt("Digite a nota do aluno.");

// if(nota >= 60) {
//     alert("Aprovado!")
// } else {
//     alert("Reprovado!")
// }

// Exercício 4.
// let numero = prompt("Digite um número.");

// if(numero > 0) {
//     alert("O número é positivo!");
// } 
// else if(numero == 0) {
//     alert("O número é zero!");
// }
// else {
//     alert("O número é negativo!")
// }

// Exercício 5.

// let idade = prompt("Digite sua idade.");

// if(idade > 0 && idade <= 12) {
//     alert("Você é Criança!")
// } else if(idade > 13 && idade <= 17) {
//     alert("Vocé e Adolescente!")
// } else if(idade >= 18) {
//     alert("Você é um Adulto")
// }
// else {
//     alert("Idade inválida, insira um número positivo.")
// }

// Exercício 6.
// let numero = prompt("Digite um número");

// if(numero %2 == 0) {
//     alert("O número é par.")
// }
// else {
//     alert("O número é impar.")
// }


// Nível Intermediário
// Exercício 2.
// let num1 = Number(prompt("digite o primeiro numero:"))
// let num2 = Number(prompt("digite o segundo numero:"))
// let num3 = Number(prompt("digite o terceiro numero:"))

// if(num1 >= num2 && num3){ 
// alert(`o maior numero e ${num1}`)
// }
// else if(num2 > num3){
//     alert(`o maior numero e ${num2}`)
// }
// else{
//     alert(`o maior numero e ${num3}`) 
// }

// Exercícios 4.
// let usuario = prompt("Nome de usuário");
// let senha = prompt("Senha do usuário");

// if(usuario == "admin") {
//     alert("Login bem-sucedido!");
// } else if(senha == 1234) {
//     alert("Login bem-sucedido!");
// }
// else {
//     alert("acesso negado!");
// }


// Nível Avançado
// Exercício 1
// let valorCompra = prompt("Qual o valor da compra?");

// if(valorCompra == 100) {
//     alert("Frete Grátis")
// } else if(valorCompra == 50) {
//     alert("Frete 10 reais")
// }
// else{
//     alert("Frete 20 reais.")
// }

// Exercício 2.
// let idade = prompt("Qual a sua idade?");
// let temConvite = prompt("Tem convite?");

// if(idade >= 18 && temConvite == "Sim") {
//     alert("Pode entrar!")
// } else {
//     alert("Barrado")
// }

// Exercício 3.
let nota = prompt("Qual a sua nota?");

if(nota >= 90 && nota <= 100) {
    alert("A");
} else if(nota >= 80 && nota <= 89) {
    alert("B");
} else if(nota >= 70 && nota <= 79) {
    alert("C");
} else if(nota >= 60 && nota <= 69) {
    alert("D");
} else if(nota < 60) {
    alert("F");
}

// Exercício 5.
// let estoque = prompt("Quantos produtos você quer?")

// if(estoque == 10) {
//     alert("Produto disponível")
// } else if(estoque > 1 && estoque >= 10) {
//     alert("Últimas unidades");
// } 
// else if(estoque == 0) {
//     alert("Esgotado");
// }