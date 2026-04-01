require('http').createServer((req,res)=>{
  res.end("Working");
}).listen(3000, "0.0.0.0", () => console.log("running"));
