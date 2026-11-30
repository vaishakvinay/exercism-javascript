//
// This is only a SKELETON file for the 'Tournament' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const tournamentTally = (input) => {

  let scoreBoard = {};
  let output = 'Team                           | MP |  W |  D |  L |  P';

  if (input === '') {
    return output;
  }
  else{

    let matches = input.split('\n');
    for(let i=0;i<matches.length;i++){
      let values=matches[i].split(';');
      let firstTeam = values[0];
      let secondTeam = values[1];
      let result = values[2];

      if (!(firstTeam in scoreBoard)) {
        scoreBoard[firstTeam] = {
          MP: 0,
          W: 0,
          D: 0,
          L: 0,
          P: 0
        };
      }

      if (!(secondTeam in scoreBoard)) {
        scoreBoard[secondTeam] = {
          MP: 0,
          W: 0,
          D: 0,
          L: 0,
          P: 0
        };
      }
      scoreBoard[firstTeam].MP = scoreBoard[firstTeam].MP + 1;
      scoreBoard[secondTeam].MP = scoreBoard[secondTeam].MP + 1;

      if(result === 'win'){
        scoreBoard[firstTeam].W = scoreBoard[firstTeam].W + 1;
        scoreBoard[firstTeam].P = scoreBoard[firstTeam].P + 3;
        scoreBoard[secondTeam].L = scoreBoard[secondTeam].L + 1;
      }
      else if(result === 'loss'){
      scoreBoard[secondTeam].W = scoreBoard[secondTeam].W + 1; 
      scoreBoard[secondTeam].P = scoreBoard[secondTeam].P + 3;  
      scoreBoard[firstTeam].L = scoreBoard[firstTeam].L + 1;
      }
      else{
      scoreBoard[firstTeam].D = scoreBoard[firstTeam].D + 1;
      scoreBoard[firstTeam].P = scoreBoard[firstTeam].P + 1;
      scoreBoard[secondTeam].D = scoreBoard[secondTeam].D + 1;
      scoreBoard[secondTeam].P = scoreBoard[secondTeam].P + 1;    
      }
      }
    }
    let teams = Object.keys(scoreBoard);
    teams.sort((teamA, teamB) => {
      if (scoreBoard[teamB].P === scoreBoard[teamA].P) {
    return teamA.localeCompare(teamB);
    }
    return scoreBoard[teamB].P - scoreBoard[teamA].P;
    });
    let rows=[];
    rows.push(output);
    
  for (let i in teams) {
    let team = teams[i];
    let stats = scoreBoard[team];
  
    let row = team.padEnd(31) + '| ' +
          String(stats.MP).padStart(2) + ' | ' +
          String(stats.W).padStart(2) + ' | ' +
          String(stats.D).padStart(2) + ' | ' +
          String(stats.L).padStart(2) + ' | ' +
          String(stats.P).padStart(2);
  
      rows.push(row);
    }
  
  return rows.join('\n');
  
};
