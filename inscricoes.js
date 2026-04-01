const selUser = document.getElementById('selectUsuario');
const selEv = document.getElementById('selectEvento');
const listaInscritos = document.getElementById('listaInscritos');

function popularSelects() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];

    selUser.innerHTML = usuarios.map(u => `<option value="${u}">${u}</option>`).join('');
    selEv.innerHTML = eventos.map(e => `<option value="${e.titulo}">${e.titulo}</option>`).join('');
}

function carregarInscricoes() {
    const inscricoes = JSON.parse(localStorage.getItem('inscricoes')) || [];
    listaInscritos.innerHTML = inscricoes.map(i => `<p>${i.user} - ${i.evento}</p>`).join('');
}

document.getElementById('btnInscrever').onclick = () => {
    const inscricoes = JSON.parse(localStorage.getItem('inscricoes')) || [];
    inscricoes.push({ user: selUser.value, evento: selEv.value });
    localStorage.setItem('inscricoes', JSON.stringify(inscricoes));
    carregarInscricoes();
};

popularSelects();
carregarInscricoes();