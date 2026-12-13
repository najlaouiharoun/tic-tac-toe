const gameBoard = (()=>{
    const columns = 3
    const rows = 3
    const board = []
    for (let i = 0; i < rows; i++) {
        board.push([]);
        for (let j = 0; j < columns; j++) {
            board[i].push(0);
            
        }
        
    }

    const getBoard =()=>board
    const getRows =()=>rows
    const getColumns =()=>columns

    return {getBoard,getRows,getColumns}



})()

