// Netlify ejecuta este archivo al publicar: reúne las fichas del panel
// (una por clase o noticia) en los JSON que lee la web.
const fs = require('fs');
const path = require('path');

const grupos = {
  clases: 'clases',
  destacadas: 'noticias_destacadas',
  noticias: 'noticias_secundarias'
};

for (const [carpeta, salida] of Object.entries(grupos)) {
  const dir = path.join(__dirname, 'content', 'fichas', carpeta);
  const archivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort() : [];
  const items = archivos
    .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  fs.writeFileSync(path.join(__dirname, 'content', salida + '.json'), JSON.stringify({ items }, null, 2) + '\n');
  console.log(salida + ': ' + items.length);
}
