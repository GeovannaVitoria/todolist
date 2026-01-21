let tarefas = []
visibilidadeBotao()

const mensagem = document.getElementById('mensagem')
const msgErro = '#A34743'
const msgSucesso = '#28A745'

const inputTarefa = document.getElementById('inputTarefa')
const adicionarTarefa = document.getElementById('adicionarTarefa')

function verificarTarefa() {
    let tarefa = inputTarefa.value

    if (tarefa.trim() == '') {
        mensagem.style.color = msgErro
        mensagem.textContent = 'Tarefa inválida!'
    } else {
        mensagem.style.color = msgSucesso
        mensagem.textContent = 'Tarefa adicionada com sucesso!'
        tarefas.push(tarefa)
        renderizarLista()
        visibilidadeBotao()
        console.log(tarefas)
    }
    inputTarefa.value = ''
}

inputTarefa.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        verificarTarefa()
    }
});

adicionarTarefa.addEventListener("click", verificarTarefa)


function renderizarLista() {
    const listaTarefa = document.getElementById('listaTarefa')
    listaTarefa.innerHTML = ''

    for (let i = 0; i < tarefas.length; i++) {
        const novaTarefa = document.createElement('li')
        novaTarefa.textContent = tarefas[i]

        let botaoRemover = document.createElement('button')
        botaoRemover.className = 'remover'
        botaoRemover.textContent = 'Remover'
        botaoRemover.onclick = () => removerTarefa(i)

        let botaoEditar = document.createElement('button')
        botaoEditar.className = 'editar'
        botaoEditar.textContent = 'Editar'
        botaoEditar.onclick = () => editarTarefa(i)

        listaTarefa.appendChild(novaTarefa)
        novaTarefa.appendChild(botaoRemover)
        novaTarefa.appendChild(botaoEditar)
    }
}

function removerTarefa(i) {
    tarefas.splice(i, 1)
    renderizarLista()

    visibilidadeBotao()
    console.log(tarefas)

    mensagem.style.color = msgErro
    mensagem.textContent = 'Tarefa removida!'
}

function editarTarefa(i) {
    let tarefaEditada = prompt('Atualize sua tarefa:')

    if (tarefaEditada.trim() == 0) {
        alert('Tarefa inválida')
    } else {
        mensagem.style.color = msgSucesso
        mensagem.textContent = 'Tarefa editada com sucesso!'
        tarefas.splice(i, 1, tarefaEditada)
        renderizarLista()
    }
}

function visibilidadeBotao() {
    const botaoLista = document.getElementById('botaoLista')

    if (tarefas.length == 0) {
        botaoLista.style.display = 'none'

    } else {
        botaoLista.style.display = 'inline'
        botaoLista.onclick = () => limparLista()
    }
}

function limparLista() {
    tarefas = []
    renderizarLista()

    mensagem.style.color = msgSucesso
    mensagem.textContent = 'A lista foi limpa com sucesso!'

    visibilidadeBotao()
    console.log(tarefas)
}