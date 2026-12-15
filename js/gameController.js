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

    const printNewRound =  ()=> {
        gameBoard.printBoard()
        console.log(`${getActivePlayer().getName()}'s turn! `)

    }
    const playRound = (row,column)=>{
        `${getActivePlayer().getName()} plays ${getActivePlayer().getToken()} on ${row}, ${column}`
        gameBoard.placeToken(getActivePlayer(),row,column)
        switchPlayersTurn()
        printNewRound()
    }
    return{
        printNewRound,
        getActivePlayer,
        playRound
    }



}

const game = GameController();
game.printNewRound();
const tester = new CreatePlayer("test","test")