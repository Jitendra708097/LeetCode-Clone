why we use cors?
By default, web browsers follow the Same-Origin Policy, which blocks a web page from making requests to a different domain than the one that served the web page. CORS is a mechanism that tells the browser it's safe to allow your React app to talk to your Express server.

The simple app.use(cors()) allows requests from any origin. This is fine for development but should be restricted in production.