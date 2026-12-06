// service-worker.js — gerado pelo Mini SK em 06/12/2026, 10:29:06
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-laboratorio-projetos-';
const CACHE = PREFIXO + 'mxbvo30r';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./cb1.png",
  "./css/antigo.css",
  "./css/app.css",
  "./css/extra.css",
  "./favicon.ico",
  "./ferramentas/arrumador.html",
  "./ferramentas/colador.html",
  "./ferramentas/dissecador.html",
  "./ferramentas/dividir-juntar.html",
  "./ferramentas/faxina.html",
  "./ferramentas/iara-suite.html",
  "./ferramentas/juntador.html",
  "./ferramentas/laboratorio2/index.html",
  "./ferramentas/laboratorio2/js/00-casca.js",
  "./ferramentas/laboratorio2/js/02-importar.js",
  "./ferramentas/laboratorio2/js/03-dependencias.js",
  "./ferramentas/laboratorio2/js/04-analisar.js",
  "./ferramentas/laboratorio2/js/05-plano.js",
  "./ferramentas/laboratorio2/js/05a-markdown.js",
  "./ferramentas/laboratorio2/js/06-scripts.js",
  "./ferramentas/laboratorio2/js/06b-scripts-fim.js",
  "./ferramentas/laboratorio2/js/07-terminal.js",
  "./ferramentas/laboratorio2/js/07a-busca-npm.js",
  "./ferramentas/laboratorio2/js/08-exportar.js",
  "./ferramentas/laboratorio2/js/09-integracao.js",
  "./ferramentas/laboratorio2/js/10-celular.js",
  "./ferramentas/laboratorio2/js/11-lab-base.js",
  "./ferramentas/laboratorio2/js/12-lab-mapa.js",
  "./ferramentas/laboratorio2/js/13-lab-previa.js",
  "./ferramentas/laboratorio2/js/14-lab-pesquisa.js",
  "./ferramentas/laboratorio2/js/15-lab-comparar.js",
  "./ferramentas/laboratorio2/js/15a-tar.js",
  "./ferramentas/laboratorio2/js/16-lab-ferramentas.js",
  "./ferramentas/laboratorio2/js/17-lab-termux.js",
  "./ferramentas/laboratorio2/js/18-lab-desmontar.js",
  "./ferramentas/laboratorio2/LEIA-ME.md",
  "./ferramentas/laboratorio2/lib/acorn.min.js",
  "./ferramentas/laboratorio2/lib/jszip.min.js",
  "./ferramentas/laboratorio2/lib/pako.min.js",
  "./ferramentas/mapeador.html",
  "./ferramentas/meu-projeto.html",
  "./ferramentas/montador.html",
  "./ferramentas/numerador.html",
  "./ferramentas/picotador.html",
  "./ferramentas/preparador.html",
  "./ferramentas/projeto-lab.html",
  "./ferramentas/replicador.html",
  "./hub.html",
  "./hub.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./js/00-base.js",
  "./js/10-banco.js",
  "./js/20-importar.js",
  "./js/30-analise.js",
  "./js/40-plano.js",
  "./js/50-comparar.js",
  "./js/60-ferramentas.js",
  "./js/70-ia.js",
  "./js/75-memoria.js",
  "./js/80-terminal.js",
  "./js/90-lab-ponte.js",
  "./js/91-lab-base.js",
  "./js/92-lab-mapa.js",
  "./js/93-lab-previa.js",
  "./js/94-lab-desmontar.js",
  "./js/95-fatiador.js",
  "./js/96-recuperar.js",
  "./js/96e-editar.js",
  "./js/96f-ponte-studio.js",
  "./js/96g-repo.js",
  "./js/97-brincar.js",
  "./js/98-combinar.js",
  "./js/98w-desembrulhar.js",
  "./js/98x-raiox.js",
  "./js/98x2-raiox-mais.js",
  "./js/98y-grupos.js",
  "./js/98z-navegar.js",
  "./js/99-app.js",
  "./js/sk-repo.js",
  "./js/tema.js",
  "./kits/juntar.py",
  "./kits/kit-replit.cjs",
  "./kits/organizar.py",
  "./kits/receita-montar/js/40-ferramentas.js",
  "./kits/receita-montar/montar.py",
  "./kits/receita-montar/PEDIDO-PARA-A-IA.txt",
  "./kits/receita-montar/RECEITA-MONTAR.md",
  "./kits/receita-montar/receita.json",
  "./kits/servir.py",
  "./kits/voz-francisco.py",
  "./LEIA-ME.txt",
  "./lib/acorn.min.js",
  "./lib/jszip.min.js",
  "./manifest.json",
  "./PLANO.md",
  "./README.md",
  "./RECEITA.md"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
