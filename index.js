
const http = require('http');
const { URL } = require('url');
const news = require('./news.json');

const server = http.createServer( (req, res) => {

    const url = new URL(req.url, 'http://localhost:3000');

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    if(url.pathname === '/') {
        res.statusCode = 200;

        let articles = "";

        news.forEach((article, id) => {
            articles += `<p>${article.title}</p>`;
        });

        const html = `
            <!DOCTYPE HTML>
            <html>
                <head><title>Test da li ovo radi?</title></head>
                <body>${articles}</body>
            </html>
        `;


        res.end(html);
    }
    else if(url.pathname === '/kontakt') {
        res.statusCode = 303;
        res.setHeader('Location', '/');
        res.end();
    }
    else if(url.pathname === '/news') {
        res.statusCode = 200;

        const title = url.searchParams.get('title');
        const articleFound = news.find(article => article.title === title);

        if(articleFound) {
            res.end("Nasli smo clanak");
        } else {
            res.end("Clanak ne postoji!");
        }
    }
    else {
        res.statusCode = 404;
        res.end("Ova stranica ne postoji!");
    }


} );

server.listen(3000);

console.log("Server running at: http://localhost:3000/");

