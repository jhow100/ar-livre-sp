const parques = [
    {n: "Ibirapuera", d: "Seg-Dom", h: "05h-00h", l: "https://parqueibirapuera.org/", m: "https://www.google.com/maps/search/Parque+Ibirapuera"},
    {n: "Villa-Lobos", d: "Seg-Dom", h: "05h30-19h", l: "https://parquevillalobos.com.br/", m: "https://www.google.com/maps/search/Parque+Villa+Lobos"},
    {n: "Pq. do Povo", d: "Seg-Dom", h: "06h-22h", l: "https://www.parquedopovo.org/", m: "https://www.google.com/maps/search/Parque+do+Povo+SP"},
    {n: "Água Branca", d: "Seg-Dom", h: "06h-20h", l: "https://www.parqueaguabranca.com/", m: "https://www.google.com/maps/search/Parque+da+Agua+Branca"},
    {n: "Cantareira", d: "Qua-Dom", h: "08h-17h", l: "https://www.urbiaparques.com.br/parques/floresta-cantareira", m: "https://www.google.com/maps/search/Parque+Estadual+da+Cantareira"},
    {n: "Horto Florestal", d: "Seg-Dom", h: "06h-18h", l: "https://www.urbiaparques.com.br/parques/horto-florestal", m: "https://www.google.com/maps/search/Horto+Florestal+SP"},
    {n: "Bruno Covas", d: "24h", h: "Todos os dias", l: "https://cidadedesaopaulo.com/places/parque-linear-bruno-covas-2/", m: "https://www.google.com/maps/search/Parque+Bruno+Covas"},
    {n: "Pq. do Carmo", d: "Seg-Dom", h: "05h30-20h", l: "https://www.parquedocarmo.net/", m: "https://www.google.com/maps/search/Parque+do+Carmo"},
    {n: "Burle Marx", d: "Seg-Dom", h: "07h-19h", l: "https://www.fundacaoaronbirmann.org.br/pagina/parque-burle-marx", m: "https://www.google.com/maps/search/Parque+Burle+Marx"},
    {n: "Pq. da Juventude", d: "Seg-Dom", h: "06h-19h", l: "https://cidadedesaopaulo.com/places/parque-da-juventude/", m: "https://www.google.com/maps/search/Parque+da+Juventude"},
    {n: "Ecológico Tietê", d: "Seg-Dom", h: "08h-17h", l: "https://www.parqueecologicodotiete.com.br/", m: "https://www.google.com/maps/search/Parque+Ecologico+do+Tiete"},
    {n: "Independência", d: "Seg-Dom", h: "05h-20h", l: "https://prefeitura.sp.gov.br/web/meio_ambiente/w/parques/regiao_sul/5747", m: "https://www.google.com/maps/search/Parque+da+Independencia"},
    {n: "Aclimação", d: "Seg-Dom", h: "06h-20h", l: "https://prefeitura.sp.gov.br/web/meio_ambiente/w/parques/regiao_centrooeste/5728", m: "https://www.google.com/maps/search/Parque+da+Aclimacao"},
    {n: "Vila Guilherme", d: "Seg-Dom", h: "06h-20h", l: "https://prefeitura.sp.gov.br/web/meio_ambiente/w/parques/regiao_norte/143407", m: "https://www.google.com/maps/search/Parque+Vila+Guilherme"},
    {n: "Pq. Tiquatira", d: "24h", h: "Todos os dias", l: "https://sampasaudeemmovimento.com/parques/parque-tiquatira/", m: "https://www.google.com/maps/search/Parque+Tiquatira"}
];

function carregarTudo() {
    const track = document.getElementById('track');
    parques.forEach(p => {
        track.innerHTML += `
        <div class="parque-card">
            <a href="${p.l}" target="_blank" style="color:#2e7d32; text-decoration:none; font-weight:bold; font-size:1.3rem;">${p.n}</a>
            <p style="margin-top:10px;"><strong>${p.d}</strong></p>
            <p style="font-size:0.9rem; color:#666;">🕒 ${p.h}</p>
            <a href="${p.m}" target="_blank" class="btn-mapa-card">Ver no Mapa</a>
        </div>`;
    });
    carregarDicas();
    carregarNoticias();
    carregarLinks();
}

function carregarDicas() {
    const grid = document.getElementById('dicas-grid');
    const d = ["Beba 2L de água", "Caminhe 30min", "Sol antes das 10h", "Respire ar puro", "Coma frutas", "Alongue o corpo"];
    grid.innerHTML = "";
    d.sort(() => 0.5 - Math.random()).slice(0, 4).forEach(item => {
        grid.innerHTML += `<div class="card-info">${item}</div>`;
    });
}

function carregarNoticias() {
    const grid = document.getElementById('news-grid');
    const n = [
        {t: "Aulão de Ginástica no Pq. do Carmo", data: "26/12/2025"},
        {t: "Nova iluminação na ciclovia da Marginal", data: "24/12/2025"},
        {t: "Ioga para iniciantes no Ibirapuera", data: "22/12/2025"},
        {t: "Festival de Ciclismo na Av. Paulista", data: "20/12/2025"},
        {t: "Workshop de nutrição nos Parques", data: "18/12/2025"}
    ];
    grid.innerHTML = "";
    n.sort(() => 0.5 - Math.random()).slice(0, 3).forEach(item => {
        grid.innerHTML += `<div class="news-item"><span class="news-date">📅 ${item.data}</span><div class="news-title">${item.t}</div></div>`;
    });
}

function carregarLinks() {
    const blogs = [
        {n: "VivaBem UOL", u: "https://www.uol.com.br/vivabem/"},
        {n: "Veja Saúde", u: "https://saude.abril.com.br/"},
        {n: "Eu Atleta (GE)", u: "https://ge.globo.com/eu-atleta/"},
        {n: "Portal Drauzio Varella", u: "https://drauziovarella.uol.com.br/"},
        {n: "Mundo Boa Forma", u: "https://www.mundoboaforma.com.br/"}
    ];
    const corridas = [
        {n: "Ativo.com (Calendário)", u: "https://www.ativo.com/"},
        {n: "Ticket Agora (Eventos)", u: "https://www.ticketagora.com.br/"},
        {n: "Yescom Corridas", u: "https://www.yescom.com.br/"},
        {n: "Iguana Sports", u: "https://www.iguanasports.com.br/"},
        {n: "CorridasBR", u: "https://www.corridasbr.com.br/"}
    ];

    const blogList = document.getElementById('blog-links');
    const raceList = document.getElementById('race-links');
    blogList.innerHTML = "";
    raceList.innerHTML = "";

    blogs.forEach(b => {
        blogList.innerHTML += `<li><a href="${b.u}" target="_blank" style="color:#2e7d32; font-weight:bold; text-decoration:none;">${b.n}</a></li>`;
    });
    corridas.forEach(c => {
        raceList.innerHTML += `<li><a href="${c.u}" target="_blank" style="color:#2e7d32; font-weight:bold; text-decoration:none;">${c.n}</a></li>`;
    });
}

function calcularIMC() {
    const p = parseFloat(document.getElementById('peso').value);
    let a = parseFloat(document.getElementById('altura').value);
    if(a > 100) a /= 100;
    const res = document.getElementById('resultado-imc');
    if(p && a) {
        const imc = (p / (a * a)).toFixed(1);
        let status = imc < 18.5 ? "Abaixo do peso" : imc < 25 ? "Peso Ideal" : imc < 30 ? "Sobrepeso" : "Obesidade";
        res.innerHTML = `<h3 style="color:#2e7d32; margin-top:20px;">Resultado: ${imc} (${status})</h3>`;
    }
}

let idx = 0;
document.getElementById('nextBtn').onclick = () => { if(idx < parques.length - 3) idx++; mover(); };
document.getElementById('prevBtn').onclick = () => { if(idx > 0) idx--; mover(); };
function mover() {
    const w = document.querySelector('.parque-card').offsetWidth + 20;
    document.getElementById('track').style.transform = `translateX(-${idx * w}px)`;
}

window.onload = carregarTudo;