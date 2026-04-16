/*1. Verifique se um número é positivo ou não.*/
let numero = 5;
let resultado = numero > 0 ?"Positivo" : "Negativo";
console.log(resultado)

/*2. Verifique se uma pessoa pode votar.
-Se sim, retorne "Pode Votar"- se não, "Não pode votar"*/
let idade = 17;
let verificar = idade > 18 ? "Pode Votar" : "Não pode votar";
console.log(verificar)

/*3. Descubra se um número é par ou ímpar.
- Se par, retorne "Par"- Se ímpar, retorne "ímpar"*/
let num = 5;
let descubra = num % 2 ===0 ? "Par" : "Ímpar";
console.log(`${num} é: ${descubra}`);

/*4.Crie uma verificação de nível de acesso.
- Se nível for "admin", retorne "Acesso total"
- Caso contrário, "Acesso restrito"*/
let id = "Admin"
let acesso = id === "Admin" ? "Acesso Total" : "Acesso Restrito";
console.log(`Nível ${id} : ${acesso}`);

/*5.Aplique desconto em um produto.
- Se preço > 100, aplique 10% de desconto (multiplicar por 0.9)
- Caso contrário, mantenha o preço original*/
let preco = 89;
let precoTotal = preco > 100 ? preco * 0.9 : preco;
console.log(`Preço Original: R$ ${preco}, com desconto: R$ ${precoTotal}`);

/*6.Classifique a situação do aluno baseado na média.
- Se nota >= 7, retorne "Aprovado"
- Caso contrário, "Reprovado"*/
let nota = 7;
let avaliacao = nota >= 7 ? "Aprovado" : "Reprovado";
console.log(`${nota} : ${avaliacao}`);

/*7.Verifique se um número é par E maior que 10.
- Se sim, retorne "Atende critérios"
- Se não, "Não atende"*/
let num2 = 10;
let mostrar = num2%2 === 0 & num2 > 10? "Atende Critérios" : "Não Atende";
console.log(`O número ${num2} é ${mostrar}`);

/*8.Classifique o número em positivo, negativo ou zero.
- Se > 0: "Positivo"
- Se < 0: "Negativo"
- Se = 0: "Zero"*/
let num3 = 3;
let verifica = num3 > 0 ? "Positivo" : num3 < 0 ? "Negativo" : "Zero";
console.log(`O número ${num3} é ${verifica}`);

/*9.Simule um login simples.
- Se usuario for "admin" E senha for "123", retorne "Login OK"
- Caso contrário, "Falha no login"*/
let usuario = "admin";
let senha = "123";
let login = usuario === "admin" & senha === "123" ? "Login Ok" : "Falha no Login";
console.log(`Se você colocou usuario como: ${usuario}, e a senha for: ${senha}, ${login}`);

/*10.Classifique a pessoa por idade:
- Menor que 12: "Criança"
- Entre 12 e 17: "Adolescente"
- Entre 18 e 59: "Adulto"
- 60 ou mais: "Idoso"*/
let idade1 = 10;
let Classifique = idade1 <= 12 ? "Criança" : idade1 >= 12& idade1 <=17 ? "Adolescente" : idade1 >= 18& idade1 <=59 ? "Adulto" : "Idoso";
console.log(`A classificação da idade é: ${Classifique}`);