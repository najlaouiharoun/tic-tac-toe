function CreatePlayer(name,piece = "X") {
    this.playerName = name.toString()
    this.token = piece.toString()
}

CreatePlayer.prototype.getName= function () {
    return this.playerName
} 
CreatePlayer.prototype.getToken=function (){
    return this.token
}
