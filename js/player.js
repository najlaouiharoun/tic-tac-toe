function CreatePlayer(name,token) {
    this.name = name.toString()
    this.token = token.toString()
    this.score = 0;
}

CreatePlayer.prototype.getName= function () {
    return this.name
} 
CreatePlayer.prototype.getToken=function (){
    return this.token
}

CreatePlayer.prototype.setName = function (name = "carlos") {
    this.name = name
    return this
}
CreatePlayer.prototype.setToken = function (token = "amogus") {
    this.token = token
    return this
}
CreatePlayer.prototype.increaseScore= function () {
    this.score++
    return this

}
CreatePlayer.prototype.getScore = function () {
    return this.score
}
CreatePlayer.prototype.resetScore = function () {
    this.score = 0
    return this
}
