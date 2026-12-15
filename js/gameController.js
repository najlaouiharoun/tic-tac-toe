function GameController(
    playerOneName = "p1",
    playerTwoName = "p2"

    
){
    const players = [new CreatePlayer(playerOneName,"X"),new CreatePlayer(playerTwoName,"O")]

    let activePlayer = players[0]
    const switchPlayersTurn = ()=>{
        activePlayer = players[0] === activePlayer ? players[1]:players[0]
    }
    const getActivePlayer =  ()=> activePlayer
    const startGame = ()=>{
        gameBoard.refreshBoard()
        printNewRound()
    }
    const printNewRound =  ()=> {
        gameBoard.printBoard()
        console.log(`${getActivePlayer().getName()}'s turn! `)

    }
    const playRound = (row,column)=>{
        `${getActivePlayer().getName()} plays ${getActivePlayer().getToken()} on ${row}, ${column}`
        let doneMoving = gameBoard.placeToken(getActivePlayer(),row,column)
        if (checkWinner()) {
            console.log(`${getActivePlayer().getName()} WINS!`)
            return
        }
        
        if (doneMoving){
            switchPlayersTurn()

        }
        
        printNewRound()
    }

    const checkWinner = ()=>{
  

        for (let i = 0; i < 3; i++) {
            let VcounterRows = 0
            let VcounterColumns = 0
            for (let j = 0; j < 3; j++) {
                if (gameBoard.getBoard()[i][j].getValue()===getActivePlayer()) {
                    VcounterRows++
                }
                if (gameBoard.getBoard()[j][i].getValue()===getActivePlayer()) {
                    VcounterColumns++
                }
               
                    
                }
            
            if (VcounterRows===3 || VcounterColumns === 3) {
                return true

            }
        }
        let Vcounterdiagonals = 0
        let Vcounterdiagonals2 = 0
        for (let i = 0; i < 3; i++) {
                if (gameBoard.getBoard()[i][i].getValue()===getActivePlayer()) {
                    Vcounterdiagonals++
                }            
                if (gameBoard.getBoard()[i][3-i-1].getValue()=== getActivePlayer()) {
                    Vcounterdiagonals2++
                }

        }
        console.log(Vcounterdiagonals);
        console.log (Vcounterdiagonals2)
        
          if (Vcounterdiagonals===3 || Vcounterdiagonals2 === 3) {
                return true

            }
        return false
    }
    return{
        printNewRound,
        getActivePlayer,
        playRound,
        startGame
    }



}

const game = GameController();
game.startGame();
const tester = new CreatePlayer("test","test")