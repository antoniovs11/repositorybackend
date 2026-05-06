require('dotenv').config()
const http= require('http')

const requestController= function(req, res){
    res.writeHead(200, {"Content-Type": "text/plain"})
    res.end("BIENVENIDOS AL CURSO")
}

const server=http.createServer(requestController)

const PORT=process.env.PORT

server.listen(PORT, function(){
console.log("Aplicacion corriendo en: " + PORT)
})