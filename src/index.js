const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0
};


const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0
};

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock(){
    let random = Math.random();
    let result;
    switch(true) {
        case (random < 0.33):
            result = "RETA";
            break;
        case (random < 0.66):
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
    }
    return result;
}

async function logRollResult(playerName, block, diceResult, attribute) {
    console.log(`${playerName}🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
    

}

async function playRaceEngine(player1, player2) {
    for(let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);

        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`);

        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();
        
        let totalTestSkill1, totalTestSkill2;

        if(block === "RETA") {
            totalTestSkill1 = player1.VELOCIDADE + diceResult1;
            totalTestSkill2 = player2.VELOCIDADE + diceResult2;

            await logRollResult(player1.NOME, "velocidade", diceResult1, player1.VELOCIDADE);
            await logRollResult(player2.NOME, "velocidade", diceResult2, player2.VELOCIDADE);

            await awardPoints(totalTestSkill1, totalTestSkill2);

        }

        if(block === "CURVA") {
            totalTestSkill1 = player1.MANOBRABILIDADE + diceResult1;
            totalTestSkill2 = player2.MANOBRABILIDADE + diceResult2;
            await logRollResult(player1.NOME, "manobrabilidade", diceResult1, player1.MANOBRABILIDADE);
            await logRollResult(player2.NOME, "manobrabilidade", diceResult2, player2.MANOBRABILIDADE);

            await awardPoints(totalTestSkill1, totalTestSkill2);

        }

        if(block === "CONFRONTO") {
            powerResult1 = player1.PODER + diceResult1;
            powerResult2 = player2.PODER + diceResult2;
            await logRollResult(player1.NOME, "poder", diceResult1, player1.PODER);
            await logRollResult(player2.NOME, "poder", diceResult2, player2.PODER);

            await removePoints(powerResult1, powerResult2);

         }
    }

}
async function awardPoints(totalTestSkill1, totalTestSkill2) {
    if (totalTestSkill1 > totalTestSkill2){
        console.log(`${player1.NOME} marcou 1 ponto!`);
        player1.PONTOS += 1;
        }
        else if (totalTestSkill2 > totalTestSkill1){
        console.log(`${player2.NOME} marcou 1 ponto!`);
        player2.PONTOS += 1;
    } else if (totalTestSkill1 === totalTestSkill2){
        console.log("Empate! Ninguém marcou ponto!");
    }
}

async function removePoints(powerResult1, powerResult2) {
    if(powerResult1 > powerResult2 && player2.PONTOS > 0){
        player2.PONTOS -= 1;
        console.log(`${player1.NOME} venceu ${player2.NOME}! ${player2.NOME} perdeu 1 ponto!`);
    }
    if(powerResult2 > powerResult1 && player1.PONTOS > 0){
        player1.PONTOS -= 1;
        console.log(`${player2.NOME} venceu ${player1.NOME}! ${player1.NOME} perdeu 1 ponto!`);
    }
    console.log(powerResult1 === powerResult2 ? "Empate! Nenhum ponto foi perdido" : "");
}

async function declareWinner(player1, player2) {
    console.log(`🏆 Resultado Final: ${player1.NOME} ${player1.PONTOS} x ${player2.PONTOS} ${player2.NOME}`);
    if (player1.PONTOS > player2.PONTOS) {
        console.log(`🎉 ${player1.NOME} é o vencedor!`);
    } else if (player2.PONTOS > player1.PONTOS) {
        console.log(`🎉 ${player2.NOME} é o vencedor!`);
    } else {
        console.log("Empate! Ninguém venceu.");
    }
}

(async function main(){
    console.log(`Corrida entre ${player1.NOME} e ${player2.NOME} começou!`);
    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
})();