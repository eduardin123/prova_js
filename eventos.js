// 1. Referências dos elementos (Garanta que os IDs batem com o HTML)
const btnSalvar = document.getElementById('btnSalvar');
const listaEventosDiv = document.getElementById('listaEventos');

// 2. Função para renderizar os eventos na tela
function carregarEventos() {
    if (!listaEventosDiv) return;

    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
    listaEventosDiv.innerHTML = '';

    eventos.forEach((ev, index) => {
        const item = document.createElement('div'); // Mudado para div para melhor estilo
        item.className = 'evento-item';
        item.innerHTML = `
            <span>${ev.titulo} - ${ev.data}</span>
            <button onclick="removerEvento(${index})">x</button>
        `;
        listaEventosDiv.appendChild(item);
    });
}

// 3. Lógica para Salvar
if (btnSalvar) {
    btnSalvar.onclick = () => {
        const tituloInput = document.getElementById('titulo');
        const dataInput = document.getElementById('data');
        
        if (tituloInput.value && dataInput.value) {
            const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
            eventos.push({ 
                titulo: tituloInput.value, 
                data: dataInput.value 
            });
            
            localStorage.setItem('eventos', JSON.stringify(eventos));
            
            // Limpa os campos após salvar
            tituloInput.value = '';
            dataInput.value = '';
            
            carregarEventos();
        } else {
            alert("Preencha todos os campos!");
        }
    };
}

// 4. CRUCIAL: Tornar a função de remover global
// Sem isso, o onclick="removerEvento(0)" no HTML não encontra a função
window.removerEvento = (index) => {
    let eventos = JSON.parse(localStorage.getItem('eventos')) || [];
    eventos.splice(index, 1);
    localStorage.setItem('eventos', JSON.stringify(eventos));
    carregarEventos();
};

// 5. Executa ao carregar a página
carregarEventos();