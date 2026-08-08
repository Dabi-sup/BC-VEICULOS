const rl = require("node:readline");

const prompt = rl.createInterface({
    input: process.stdin, output: process.stdout
});

console.log("----------------------------------------------------------------------------------------------")
 console.log(`
██████╗  ██████╗    ██╗   ██╗███████╗██╗ ██████╗██╗   ██╗██╗      ██████╗ ███████╗
██╔══██╗██╔════╝    ██║   ██║██╔════╝██║██╔════╝██║   ██║██║     ██╔═══██╗██╔════╝
██████╔╝██║         ██║   ██║█████╗  ██║██║     ██║   ██║██║     ██║   ██║███████╗
██╔══██╗██║         ╚██╗ ██╔╝██╔══╝  ██║██║     ██║   ██║██║     ██║   ██║╚════██║
██████╔╝╚██████╗     ╚████╔╝ ███████╗██║╚██████╗╚██████╔╝███████╗╚██████╔╝███████║
╚═════╝  ╚═════╝      ╚═══╝  ╚══════╝╚═╝ ╚═════╝ ╚═════╝ ╚══════╝ ╚═════╝ ╚══════╝
`);
console.log("----------------------------------------------------------------------------------------------")

console.log("Seja bem vindo a BC Veiculos, a concessionaria de veiculos mais famosa do Brasil.")



prompt.question("Qual o seu nome? ", nome =>{
    let nome_input = (nome);
console.log("----------------------------------------------------------------------------------------------")

console.log(`Muito bem ${nome_input}, em nossa loja nós temos:`)
console.log(`[1] Carros
[2] Motos`)
console.log("----------------------------------------------------------------------------------------------")


prompt.question(`Quais serviços podemos lhe oferecer? `, carro_moto =>{
    let veiculo= (carro_moto);

    if (carro_moto == 2){
        console.log(`Excelente ${nome}, você escolheu as motos.`)
        console.log("----------------------------------------------------------------------------------------------")

        console.log("Temos:")
        console.log("[1] Biz - 17K R$")
        console.log("[2] Honda NXR 160 Bros - 25K R$")
        prompt.question(`Qual o seu saldo disponivel para a compra? `, saldo =>{  
          saldo = Number.parseInt(saldo.replace(/\./g,""));
            let saldo_cliente = saldo;



        prompt.question(`Qual moto vai levar ${nome}?: `, modelo_moto =>{
            if (modelo_moto == 1 && saldo_cliente >= 17000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Meus parabens ${nome} voce tem saldo suficiente e acaba adquirir a Biz, aproveite`);
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();
            }else if (modelo_moto == 1 && saldo_cliente < 17000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Sentimos muito ${nome} más voce não tem saldo suficiente para adquirir a Biz.`);
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();
        
        
            }else if (modelo_moto == 2 && saldo_cliente >= 25000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} voce tem saldo suficiente e adquiririu uma Honda NXR 160 Bros, aproveite!!!`);
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();

            }else if (modelo_moto == 2 && saldo_cliente < 25000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Sentimos muito ${nome} más voce não tem saldo suficiente para adquirir a Honda NXR 160 Bros.`);
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();


            }else {
                console.log("----------------------------------------------------------------------------------------------")
                console.log("Comando errado Tente Novamente");
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();

            }
        })
        })
    } else if (carro_moto == 1) {
        console.log(`Excelente ${nome}, voce escolheu os carros.`)
        console.log("----------------------------------------------------------------------------------------------")
        console.log("Temos:")
        console.log("[1] Corola - 290K R$")
        console.log("[2] Supra MK4 - 980K R$")

        
        prompt.question(`Qual o seu saldo disponivel para a compra? `, saldo =>{
            saldo = Number.parseInt(saldo.replace(/\./g,""));
            let saldo_cliente = saldo;

        prompt.question(`Qual carro vai levar ${nome}?: `, modelo_carro =>{   
            if (modelo_carro == 1 && saldo_cliente >= 290000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} voce tem saldo suficiente e acaba de adquirir um Corola, aproveite!!!`)
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();

            } else if (modelo_carro == 1 && saldo_cliente < 290000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Sentimos muito ${nome} más voce não tem saldo suficiente para adquirir o Corola`)
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();

            } else if (modelo_carro == 2 && saldo_cliente >= 980000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Meus parabéns ${nome} você tem saldo suficiente e acaba de adquirir um Supra MK4, aproveite!! `)
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();

            } else if (modelo_carro == 2 && saldo_cliente < 980000){
                console.log("----------------------------------------------------------------------------------------------")
                console.log(`Sentimos muito ${nome} más voce não tem saldo suficiente para adquirir o Supra MK4`)
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();
            }else{
                console.log("----------------------------------------------------------------------------------------------")
                console.log("Comando errado Tente Novamente.");
                console.log("----------------------------------------------------------------------------------------------")
                prompt.close();
            }
        })
        })
    } else {
        console.log("----------------------------------------------------------------------------------------------")
        console.log("Comando errado Tente Novamente.")
        console.log("----------------------------------------------------------------------------------------------")
        prompt.close();
    }
});
});



//// MELHORIAS ////

/* Tentar adicionar estruturas de caso (switch), pois facilita ao inves de if else
    Colocar tambem um sistema de saldo para poder fazer a somatoria se o cliente pode ou nao realizar a compra

*/


