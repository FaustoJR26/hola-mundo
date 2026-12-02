const http = require("node:http");

const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hola Mundo</title>
</head>
<body style="font-family: sans-serif; text-align: center; margin-top: 20vh">
  <h1>¡Hola Mundo!</h1>
  <p>Aplicación web en Node.js ejecutándose en Docker.</p>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));

// Permite que "docker stop" cierre la app de inmediato
process.on("SIGTERM", () => process.exit(0));
