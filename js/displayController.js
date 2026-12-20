const displayController = (()=>{
    const boardView = document.querySelector(".board")
    const dialog = document.querySelector("#dialog");
    const settingButtons = document.querySelector(".settings");
    const closeButton = document.querySelector(".close")
    const submitButton = document.querySelector(".submit")
    const scoreDisplay = document.querySelector(".score-display")
    const gameHistory = document.querySelector(".game-history")

    const updateScreen = (message = "")=>{
        boardView.textContent = ""
        const board = gameBoard.getBoard()
        const turnView = document.createElement("div")

        board.forEach((row,rowIndex) => {
            row.forEach((cell,columnIndex)=>{
            const cellView = document.createElement("button")
            cellView.classList.add("cell")
            cellView.textContent = cell.getValue()===""? cell.getValue(): cell.getValue().getToken()
            cellView.dataset.column = columnIndex
            cellView.dataset.row = rowIndex
            boardView.appendChild(cellView)

            })            
        });
        if (message) {
            turnView.textContent = message
            boardView.appendChild(turnView)
            updateScoreDisplay()

            return
        }

        turnView.textContent = `${game.getActivePlayer().getName()}'s turn! `
        boardView.appendChild(turnView)

        return
    }
    const clickHandelerBoard = (e)=>{
        const target = e.target
        if (!target.dataset.column) return;
    
        game.playRound(target.dataset.row,target.dataset.column)

    }
    const playerConfig = (e)=>{
        e.preventDefault()
        const position = dialog.dataset.playerTarget
        console.log
        const name = document.querySelector("#playerName").value
        const token = document.querySelector("#playerToken").value

        game.playerProperties(position,name,token)
        dialog.close()
    
        

    }

    const openModalP1 = (e)=>{
        const target = e.target
        dialog.dataset.playerTarget = target.dataset.position
        dialog.showModal();        

    }    
    const closeModal = (e)=>{
        e.preventDefault()

        dialog.close()
    }


    const updateScoreDisplay = ()=>{
        const scores = game.getScores()
        scoreDisplay.textContent = `score: ${scores[0]} - ${scores[1]}`


    }
    const updateHistoryDisplay = ()=>{
        const gamelog = document.createElement("div")
        const scores = game.getScores()
        gamelog.textContent =
        `Game ${gameHistory.childElementCount}: ${scores[0]} - ${scores[1]}`
        gameHistory.appendChild(gamelog)
    }
    boardView.addEventListener('click',clickHandelerBoard);
    settingButtons.addEventListener('click',openModalP1);
    closeButton.addEventListener('click',closeModal);
    submitButton.addEventListener('click',playerConfig);

    return {updateScreen,updateHistoryDisplay}
})()

