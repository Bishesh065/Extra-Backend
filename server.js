const http =require("http")


const server =http.createServer((req,res)=>{
    res.end("helloa");


})
server.listen(3000,()=>{
    console.log("SERVER IS LISTENING")
})