const http=require('http');
const server= http.createServer((req, resp)=>{
 resp.write(`
    <head>
    <title> Response </title>
    </head>
    <body>
    <h1> New File</h1>
    <h2> Pratyakshi</h2>
    <h3>`+new Date()+`</h3>
    </body>
    `)
    resp.end();
}).listen(7800);