
const API = 'http://localhost:3000/jogos';

// Listar os jogos
async function cadastroJogos() {
    const reposta = await fetch(API); // acessar a API

    const jogos = await reposta.json(); // armazenar as respostas e converte para json.

    const resultado = document.getElementById('listaJogos');

    resultado.innerHTML = '';

    jogos.forEach(jogo => {
        resultado.innerHTML += `
      <li>
        <strong>${jogo.nome}</strong><br>

    Plataforma: ${jogo.plataforma}<br>

    Status: ${jogo.status}<br><br>

    <button id="deletar" onclick="deletarJogo(${jogo.id})">
      Excluir
    </button>

    <button id="editar" onclick="editarStatus(${jogo.id})">
      Editar Status
    </button>
      </li>
    `;
    });
}

async function inserirJogos() {
    // Pegando os valores dos inputs
    const nome = document.getElementById('nome').value;

    const plataforma = document.getElementById('plataforma').value;

    const status = document.getElementById('status').value;

    // Enviando para a API
    await fetch(API, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            nome,
            plataforma,
            status
        })
    });

    // limpar inputs
    document.getElementById('nome').value = '';
    document.getElementById('plataforma').value = '';

    //atualizar lista
    cadastroJogos();
}

async function deletarJogo(id) {
    await fetch(`${API}/${id}`, {

        method: 'DELETE'

    });

    cadastroJogos();
}

async function editarStatus(id) {

    const novoStatus = prompt(
        'Digite o novo status: Jogando ou Zerado'
    );

    await fetch(`${API}/${id}`, {
        method: 'PATCH',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            status: novoStatus
        })
    });

    cadastroJogos();
}

cadastroJogos();