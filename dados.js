/* ============================================================
   ESTOQUE DA GLOBAL CELULARES
   Para atualizar o catálogo, edite só este arquivo.
   - modelo: precisa bater com um nome da tabela IMAGENS abaixo
   - não coloque anotações internas aqui: este arquivo é público
   - selo: texto que aparece no card (opcional)
   ============================================================ */

const WHATSAPP = "556992514144";

/* Categorias da loja (ícones do topo + seção "Mais da Global") */
const CATEGORIAS = [
  { id: "iphone",     nome: "iPhone",      img: "img/modelos/17-pro.webp",  link: "#lancamento" },
  { id: "ipad",       nome: "iPad",        img: "img/cat/ipad.webp",        titulo: "iPad",        texto: "Para estudar, trabalhar e criar.",               msg: "Olá! Quero conhecer os iPads disponíveis." },
  { id: "mac",        nome: "Mac",         img: "img/cat/mac.webp",         titulo: "MacBook",     texto: "Leve, rápido e com bateria para o dia todo.",   msg: "Olá! Quero conhecer os MacBooks disponíveis." },
  { id: "watch",      nome: "Apple Watch", img: "img/cat/watch.webp",       titulo: "Apple Watch", texto: "Saúde, treino e notificações no pulso.",        msg: "Olá! Quero conhecer os Apple Watch disponíveis." },
  { id: "airpods",    nome: "AirPods",     img: "img/cat/airpods.webp",     titulo: "AirPods",     texto: "Som de verdade, sem fio nenhum.",               msg: "Olá! Quero conhecer os AirPods disponíveis." },
  { id: "acessorios", nome: "Acessórios",  img: "",                         titulo: "Acessórios",  texto: "Capas, películas, carregadores e cabos.",       msg: "Olá! Quero ver os acessórios disponíveis." },
  { id: "starlink",   nome: "Starlink",    img: "img/cat/starlink.webp",    titulo: "Starlink",    texto: "Internet via satélite onde o sinal não chega.", msg: "Olá! Quero informações sobre os kits Starlink." },
  { id: "drones",     nome: "Drones",      img: "img/cat/drone.webp",       titulo: "Drones",      texto: "Imagens aéreas com estabilidade e qualidade.",  msg: "Olá! Quero conhecer os drones disponíveis." },
];

/* Lançamento — aba iPhone 18 Pro */
const LANCAMENTO = [
  { modelo: "iPhone 18 Pro Max", img: "img/modelos/18-pro-max.webp" },
  { modelo: "iPhone 18 Pro",     img: "img/modelos/18-pro.webp" },
];

/* Novos lacrados (sem preço: "Sob consulta") */
const NOVOS = [
  "iPhone 17 Pro Max",
  "iPhone 17 Pro",
  "iPhone 17",
  "iPhone Air",
  "iPhone 16",
];

/* Seminovos — lista de 27/11/2026 */
const SEMINOVOS = [
  { modelo: "iPhone 12 Pro",     gb: 256, cor: "Azul",             bateria: 100, preco: 2699 },
  { modelo: "iPhone 13",         gb: 128, cor: "Azul",             bateria: 86,  preco: 2999 },
  { modelo: "iPhone 13",         gb: 128, cor: "Branco",           bateria: 100, preco: 2999 },
  { modelo: "iPhone 13",         gb: 128, cor: "Azul",             bateria: 100, preco: 2999 },
  { modelo: "iPhone 13",         gb: 512, cor: "Pink",             bateria: 87,  preco: 3699 },
  { modelo: "iPhone 13 Pro",     gb: 256, cor: "Gold",             bateria: 100, preco: 3499 },
  { modelo: "iPhone 13 Pro",     gb: 256, cor: "Gold",             bateria: 100, preco: 3499 },
  { modelo: "iPhone 13 Pro Max", gb: 128, cor: "Alpine Green",     bateria: 100, preco: 3299 },
  { modelo: "iPhone 13 Pro Max", gb: 128, cor: "Graphite",         bateria: 90,  preco: 3299 },
  { modelo: "iPhone 13 Pro Max", gb: 256, cor: "Sierra Blue",      bateria: 86,  preco: 3899 },
  { modelo: "iPhone 13 Pro Max", gb: 256, cor: "Gold",             bateria: 88,  preco: 3899 },
  { modelo: "iPhone 14",         gb: 128, cor: "Midnight",         bateria: 100, preco: 2999 },
  { modelo: "iPhone 14",         gb: 128, cor: "Midnight",         bateria: 100, preco: 2999 },
  { modelo: "iPhone 14",         gb: 128, cor: "Branco",           bateria: 90,  preco: 2999 },
  { modelo: "iPhone 14 Plus",    gb: 128, cor: "Azul",             bateria: 100, preco: 3299 },
  { modelo: "iPhone 14 Pro",     gb: 128, cor: "Preto",            bateria: 100, preco: 3999 },
  { modelo: "iPhone 14 Pro",     gb: 128, cor: "Preto",            bateria: 100, preco: 3999 },
  { modelo: "iPhone 14 Pro",     gb: 128, cor: "Roxo",             bateria: 100, preco: 3999 },
  { modelo: "iPhone 14 Pro",     gb: 512, cor: "Preto",            bateria: 100, preco: 4899 },
  { modelo: "iPhone 14 Pro",     gb: 512, cor: "Preto",            bateria: 100, preco: 4899 },
  { modelo: "iPhone 14 Pro Max", gb: 128, cor: "Roxo",             bateria: 100, preco: 4399 },
  { modelo: "iPhone 14 Pro Max", gb: 256, cor: "Roxo",             bateria: 86,  preco: 4699 },
  { modelo: "iPhone 14 Pro Max", gb: 256, cor: "Roxo",             bateria: 100, preco: 4699 },
  { modelo: "iPhone 14 Pro Max", gb: 512, cor: "Preto",            bateria: 100, preco: 4999 },
  { modelo: "iPhone 14 Pro Max", gb: 512, cor: "Roxo",             bateria: 100, preco: 4999 },
  { modelo: "iPhone 15",         gb: 128, cor: "Preto",            bateria: 88,  preco: 3799 },
  { modelo: "iPhone 15",         gb: 128, cor: "Azul",             bateria: 88,  preco: 3799 },
  { modelo: "iPhone 15",         gb: 128, cor: "Azul",             bateria: 88,  preco: 3799 },
  { modelo: "iPhone 15",         gb: 256, cor: "Preto",            bateria: 91,  preco: 4399 },
  { modelo: "iPhone 15 Pro Max", gb: 256, cor: "Natural Titanium", bateria: 86,  preco: 5599 },
  { modelo: "iPhone 15 Pro Max", gb: 512, cor: "Blue Titanium",    bateria: 92,  preco: 5999 },
  { modelo: "iPhone 15 Pro Max", gb: 512, cor: "Natural Titanium", bateria: 100, preco: 5999 },
  { modelo: "iPhone 16",         gb: 128, cor: "Branco",           bateria: 89,  preco: 4599 },
  { modelo: "iPhone 16",         gb: 256, cor: "Preto",            bateria: 92,  preco: 4999, selo: "Garantia Apple até 12/26" },
];

/* Foto de cada modelo (imagens oficiais, todas as cores) */
const IMAGENS = {
  "iPhone 18 Pro Max": "18-pro-max", "iPhone 18 Pro": "18-pro",
  "iPhone 17 Pro Max": "17-pro-max", "iPhone 17 Pro": "17-pro", "iPhone 17": "17",
  "iPhone Air": "air", "iPhone 17e": "17e", "iPhone 16e": "16e",
  "iPhone 16 Pro Max": "16-pro-max", "iPhone 16 Pro": "16-pro", "iPhone 16 Plus": "16-plus", "iPhone 16": "16",
  "iPhone 15 Pro Max": "15-pro-max", "iPhone 15 Pro": "15-pro", "iPhone 15 Plus": "15-plus", "iPhone 15": "15",
  "iPhone 14 Pro Max": "14-pro-max", "iPhone 14 Pro": "14-pro", "iPhone 14 Plus": "14-plus", "iPhone 14": "14",
  "iPhone 13 Pro Max": "13-pro-max", "iPhone 13 Pro": "13-pro", "iPhone 13": "13",
  "iPhone 12 Pro Max": "12-pro-max", "iPhone 12 Pro": "12-pro", "iPhone 12": "12",
  "iPhone 11 Pro Max": "11-pro-max", "iPhone 11 Pro": "11-pro", "iPhone 11": "11",
};

/* Cor da bolinha de cada acabamento */
const CORES = {
  "Azul": "#5b7fa6", "Branco": "#f2f1ec", "Preto": "#2b2b2d", "Pink": "#f6c9cf",
  "Gold": "#e9d6b4", "Alpine Green": "#55665a", "Graphite": "#5c5b57", "Sierra Blue": "#a7c1d9",
  "Midnight": "#2e3440", "Roxo": "#6f5b85", "Natural Titanium": "#bcb6ab",
  "Blue Titanium": "#3f4a5a", "Vermelho": "#b0202a", "Verde": "#9fb9a2",
};
