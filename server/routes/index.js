import fs from 'fs';
import path from 'path';
import url from 'url';
import express from 'express';

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function routes(app) {
  // entra no diretório public.
  const publicDirectory = path.join(__dirname, '../..', 'public');

  // entra no diretório pages.
  const pagesDirectory = path.join(publicDirectory, 'pages');

  // Rota inicial
  const loadingPage = path.join(
    pagesDirectory,
    "loading",
    "index.html"
  );

  app.get("/", (req, res) => {
    res.sendFile(loadingPage);
  });

  // lê todas as pastas dentro de public/pages.
  const folders = fs.readdirSync(pagesDirectory);

  folders.forEach(folder => {
    // caminho da pasta.
    const folderPath = path.join(pagesDirectory, folder);
    // se caminho da pasta tem index.html.
    const indexFile = path.join(folderPath, 'index.html');

    // se existir, envia a rota.
    if (fs.existsSync(indexFile)) {
      app.get(`/${folder}`, (req, res) => {
        res.sendFile(indexFile);
      });
    }
  });

  app.use(express.static(publicDirectory));
}

export default routes;