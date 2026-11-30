//
// This is only a SKELETON file for the 'Camicia' exercise. It's been provided as a
// convenience to get you started writing code faster.
//



export const simulateGame = (playerA, playerB) => {
  let pile = [];
  let tricks = 0;
  let cards = 0;
  let status = '';
  let cardsTotal = playerA.length + playerB.length;
  let history = [];

  let isPlayerATurn = true;

  while (status !== 'finished' && status !== 'loop') {

  if (isPlayerATurn && playerA.length === 0) {
    playerB.push(...pile);
    pile = [];
    tricks++;
  
    if (playerB.length === cardsTotal) {
      status = 'finished';
    }
  
  } else if (!isPlayerATurn && playerB.length === 0) {
    playerA.push(...pile);
    pile = [];
    tricks++;
  
    if (playerA.length === cardsTotal) {
      status = 'finished';
    }
  }
    if (status === 'finished') {
    break;
  }
let originalA = [...playerA];
let originalB = [...playerB];

let loopFound = false;

for (let i = 0; i < history.length; i++) {
  let previousA = history[i][0];
  let previousB = history[i][1];

  if (
    originalA.length === previousA.length &&
    originalB.length === previousB.length
  ) {
    let playerAMatches = true;
    let playerBMatches = true;

    
    for (let j = 0; j < originalA.length; j++) {
      if (
        originalA[j] !== previousA[j] &&
        !(originalA[j] >= 2 && originalA[j] <= 10 &&
          previousA[j] >= 2 && previousA[j] <= 10)
      ) {
        playerAMatches = false;
        break;
      }
    }

    
    for (let j = 0; j < originalB.length; j++) {
      if (
        originalB[j] !== previousB[j] &&
        !(originalB[j] >= 2 && originalB[j] <= 10 &&
          previousB[j] >= 2 && previousB[j] <= 10)
      ) {
        playerBMatches = false;
        break;
      }
    }

  
    if (playerAMatches && playerBMatches) {
      loopFound = true;
      break;
    }
  }
}

    if (loopFound) {
      status = 'loop';
    } else {
      history.push([originalA, originalB]);
    }

    if (status === 'loop') {
    break;
    }

    let lastPaymentPlayer = null;

    let playedCard;

    if (isPlayerATurn) {
      playedCard = playerA.shift();
    } else {
      playedCard = playerB.shift();
    }

    pile.push(playedCard);
    cards++;

    let penalty = 0;

    if (playedCard === 'J') {
      penalty = 1;
    } else if (playedCard === 'Q') {
      penalty = 2;
    } else if (playedCard === 'K') {
      penalty = 3;
    } else if (playedCard === 'A') {
      penalty = 4;
    }

    if (penalty > 0) {
      lastPaymentPlayer = isPlayerATurn;
    }

    isPlayerATurn = !isPlayerATurn;
    let playerRanOut = false;

    while (penalty > 0 && !playerRanOut) {

    if (isPlayerATurn && playerA.length === 0) {
      isPlayerATurn = !isPlayerATurn;
      playerB.push(...pile);
      pile = [];
      tricks++;
      playerRanOut = true;

    } else if (!isPlayerATurn && playerB.length === 0) {
      isPlayerATurn = !isPlayerATurn;
      playerA.push(...pile);
      pile = [];
      tricks++;
      playerRanOut = true;
    }
    if (!playerRanOut) {
    let penaltyCard;

    if (isPlayerATurn) {
      penaltyCard = playerA.shift();
    } else {
      penaltyCard = playerB.shift();
    }

      pile.push(penaltyCard);
      cards++;

      if (
        penaltyCard !== 'J' &&
        penaltyCard !== 'Q' &&
        penaltyCard !== 'K' &&
        penaltyCard !== 'A'
      ) {
        penalty--;
      } else {
        if (penaltyCard === 'J') {
          penalty = 1;
        } else if (penaltyCard === 'Q') {
          penalty = 2;
        } else if (penaltyCard === 'K') {
          penalty = 3;
        } else if (penaltyCard === 'A') {
          penalty = 4;
        }

        lastPaymentPlayer = isPlayerATurn;
        isPlayerATurn = !isPlayerATurn;


      }
    }


  }
    if (penalty === 0 && lastPaymentPlayer !== null) {
    if (lastPaymentPlayer) {
      playerA.push(...pile);
    } else {
      playerB.push(...pile);
    }

    isPlayerATurn = lastPaymentPlayer;

    pile = [];
    tricks++;
  }
if (penalty === 0 && lastPaymentPlayer == null) {
      if (isPlayerATurn && playerA.length === 0) {
      isPlayerATurn = !isPlayerATurn;
      playerB.push(...pile);
      pile = [];
      tricks++;
      playerRanOut = true;

    } else if (!isPlayerATurn && playerB.length === 0) {
      isPlayerATurn = !isPlayerATurn;
      playerA.push(...pile);
      pile = [];
      tricks++;
      playerRanOut = true;
    }
      
  
}
    if (playerA.length === cardsTotal) {
      status = 'finished';
    } else if (playerB.length === cardsTotal) {
      status = 'finished';
    }

}


return {
  status: status,
  cards: cards,
  tricks: tricks
}
};

