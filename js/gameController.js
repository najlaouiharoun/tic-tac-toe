function GameController(
    playerOneName = "p1",
    playerTwoName = "p2"

    
){
    const players = [new CreatePlayer(playerOneName,"X"),new CreatePlayer(playerTwoName,"O")]
    let gameNum = 1


    let activePlayer

    const switchPlayersTurn = ()=>{
        activePlayer = players[0] === activePlayer ? players[1]:players[0]
    }
    const getActivePlayer =  ()=> activePlayer

    const startGame = ()=>{
        activePlayer = players[randomPlayer()]
        gameBoard.refreshBoard()
            if (game.getGameNum() >3) {
            gameNum = 1
            display.updateHistoryDisplay()

            players[0].resetScore()
            players[1].resetScore()
        }

    }
    const playRound = (row,column)=>{
        `${getActivePlayer().getName()} plays ${getActivePlayer().getToken()} on ${row}, ${column}`
        let doneMoving = gameBoard.placeToken(getActivePlayer(),row,column)
        if (checkWinner()) {
            activePlayer.increaseScore()
            gameNum++
            startGame()
            display.updateScreen(`${getActivePlayer().getName()} WINS!`)


            return
        }
        if (checkTie()) {
            
            gameNum++
            startGame()
            display.updateScreen(`the game is ALL tied up!`)

            return

        }
        
        if (doneMoving){
            switchPlayersTurn()

        }
        
        display.updateScreen()
    }

    const checkWinner = ()=>{
  

        for (let i = 0; i < gameBoard.getRows(); i++) {
            let VcounterRows = 0
            let VcounterColumns = 0
            for (let j = 0; j < gameBoard.getColumns(); j++) {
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
        
          if (Vcounterdiagonals===3 || Vcounterdiagonals2 === 3) {
                return true

            }
        return false
    }

    const checkTie = ()=>{
        let tieChecker = true
        gameBoard.getBoard().forEach((row) => {
            if (row.some((cell)=>cell.getValue()==='')) {
                
                tieChecker = false
                return
            }            

        });
        return tieChecker
    }
    const playerProperties =(position,name = '',token = '')=>{
        position = Number(position)
        
        
        if (name) {
            players[position].setName(name)

        }
        if (token) {
            players[position].setToken(token)
        }
        display.updateScreen()
        
        
    }
    const getScores = ()=>{        
        return [players[0].getScore(),players[1].getScore()]
        }
    const getGameNum= ()=>{
            return gameNum
    }
    const randomPlayer= ()=>{
        return Math.floor(Math.random() * 2)
    }
    

    return{
        getActivePlayer,
        playRound,
        startGame,
        playerProperties,
        checkTie,
        checkWinner,
        getScores,
        getGameNum,
    }



}
