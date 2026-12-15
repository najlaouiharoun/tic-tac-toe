const gameBoard = (()=>{
    const columns = 3
    const rows = 3
    let board


    const getBoard =()=>board
    const placeToken =  (player,row,column)=> {
        console.log(board[row][column].getValue())
        if (board[row][column].getValue() === '') {
            
            board[row][column].addToken(player)
            return true
        }
        return false
    }
    const printBoard = () =>{
        const boardWithTokens = board.map((row)=>row.map((cell)=> {            
            return cell.getValue()===''?cell.getValue():cell.getValue().getToken()}))
        console.log (boardWithTokens)
    }
    const refreshBoard = () =>{
        board = []

        for (let i = 0; i < rows; i++) {
            board.push([]);
                for (let j = 0; j < columns; j++) {
                    board[i].push(new Cell);
            
                }
        
        }

    }

    return {
        getBoard,
        placeToken,
        printBoard,
        refreshBoard
    }



})()

