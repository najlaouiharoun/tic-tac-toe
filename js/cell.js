function Cell() {
    this.value = ''

    
}

    Cell.prototype.getValue = function name() {
        return this.value
        
    } 
    Cell.prototype.addToken = function (player){
            this.value = player;
    }