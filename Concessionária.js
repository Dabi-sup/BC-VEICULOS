const rl = require("node:readline");

const prompt = rl.createInterface({
    input: process.stdin, output: process.stdout
});

console.log("-----------------------------------------------------------------------------")
 console.log(`
██████╗  ██████╗    ██╗   ██╗███████╗██╗ ██████╗██╗   ██╗██╗      ██████╗ ███████╗
██╔══██╗██╔════╝    ██║   ██║██╔════╝██║██╔════╝██║   ██║██║     ██╔═══██╗██╔════╝
██████╔╝██║         ██║   ██║█████╗  ██║██║     ██║   ██║██║     ██║   ██║███████╗
██╔══██╗██║         ╚██╗ ██╔╝██╔══╝  ██║██║     ██║   ██║██║     ██║   ██║╚════██║
██████╔╝╚██████╗     ╚████╔╝ ███████╗██║╚██████╗╚██████╔╝███████╗╚██████╔╝███████║
╚═════╝  ╚═════╝      ╚═══╝  ╚══════╝╚═╝ ╚═════╝ ╚═════╝ ╚══════╝ ╚═════╝ ╚══════╝
`);
console.log("-----------------------------------------------------------------------------")

console.log("Seja bem vindo a BC Veiculos, a concessionaria de veiculos mais famosa do Brasil.")



prompt.question("Qual o seu nome? ", nome =>{
    let nome_input = (nome);
console.log("----------------------------------------------------------------------------------")

console.log(`Muito bem ${nome_input}`)
console.log(`[1] Carros
[2] Motos`)
console.log("----------------------------------------------------------------------------------")


prompt.question(`Certo ${nome_input}, quais serviços nossa loja pode lhe oferecer? `, carro_moto =>{
    let veiculo= (carro_moto);

    if (carro_moto == 2){
        console.log(`Excelente ${nome}, você escolheu as motos`)
        console.log("----------------------------------------------------------------------------------")

        console.log("Temos:")
        console.log("[1] Biz - 17K R$")
        console.log("[2] Honda NXR 160 Bros - 25K R$")

        prompt.question(`Qual moto vai levar ${nome}?: `, modelo_moto =>{
            if (modelo_moto == 1){
                console.log("----------------------------------------------------------------------------------")
                console.log(`Meus parabens ${nome} voce acaba de adquirir uma Biz, aproveite`);
                console.log("----------------------------------------------------------------------------------")
                prompt.close();
            } else if (modelo_moto == 2){
                console.log("----------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} voce acaba de adquirir uma Honda NXR 160 Bros, aproveite!!!`);
                console.log("----------------------------------------------------------------------------------")
                prompt.close();

            } else {
                console.log("----------------------------------------------------------------------------------")
                console.log("Comando errado Tente Novamente");
                console.log("------------------------------------------------------------------------------")
                prompt.close();

            }
        })
    } else if (carro_moto == 1) {
        console.log(`Excelente ${nome}, voce escolheu os carros`)
        console.log("----------------------------------------------------------------------------------")
        console.log("Temos:")
        console.log("[1] Corola - 290K R$")
        console.log("[2] Supra MK4 - 980K R$")
        

        prompt.question(`Qual carro vai levar ${nome}?: `, modelo_carro =>{
            if (modelo_carro == 1){
                console.log("----------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} você acaba de adquirir um Corola, aproveite!!`)
                console.log("----------------------------------------------------------------------------------")
                prompt.close();

            } else if (modelo_carro == 2){
                console.log("----------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} você acaba de adquirir um Supra MK4, aproveite!! `)
                console.log("----------------------------------------------------------------------------------")
                prompt.close();
            } else{
                console.log("----------------------------------------------------------------------------------")
                console.log("Comando errado Tente Novamente.");
                console.log("----------------------------------------------------------------------------------")
                prompt.close();
            }
        }
        )
    } else {
        console.log("----------------------------------------------------------------------------------")
        console.log("Comando errado Tente Novamente.")
        console.log("----------------------------------------------------------------------------------")
        prompt.close();
    }
});
});

//// MELHORIAS ////

/* Tentar adicionar estruturas de caso (switch), pois facilita ao inves de if else
    Colocar tambem um sistema de saldo para poder fazer a somatoria se o cliente pode ou nao realizar a compra

*/


