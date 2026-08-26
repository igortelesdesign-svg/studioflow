let jobs = [];

const botaoCadastrar = document.getElementById("btnCadastrar");

botaoCadastrar.addEventListener("click", cadastrarJob);

function cadastrarJob() {

    let cliente = document.getElementById("cliente").value;
    let conteudo = document.getElementById("conteudo").value;
    let prazo = document.getElementById("prazo").value;
    let status = document.getElementById("status").value;

    if (cliente == "" || conteudo == "" || prazo == "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    let prioridade;

    if (status == "Pendente") {
        prioridade = "Alta";
    } else if (status == "Em produção") {
        prioridade = "Média";
    } else if (status == "Aguardando aprovação") {
        prioridade = "Média";
    } else {
        prioridade = "Baixa";
    }

    let job = {
        cliente: cliente,
        conteudo: conteudo,
        prazo: prazo,
        status: status,
        prioridade: prioridade
    };

    jobs.push(job);

    mostrarJobs();
    document.getElementById("cliente").value = "";
document.getElementById("conteudo").value = "";
document.getElementById("prazo").value = "";
document.getElementById("status").value = "Pendente";
function excluirJob(indice) {

    jobs.splice(indice, 1);

    mostrarJobs();
}
    console.log(job);
}

function mostrarJobs() {

    let lista = document.getElementById("listaJobs");
    let contador = document.getElementById("contadorJobs");

contador.innerText = jobs.length;

    lista.innerHTML = "";

    for (let i = 0; i < jobs.length; i++) {

        lista.innerHTML += `
            <div class="job-card">
                <h3>${jobs[i].cliente}</h3>
                <p>Conteúdo: ${jobs[i].conteudo}</p>
                <p>Prazo: ${jobs[i].prazo}</p>
                <p>Status: ${jobs[i].status}</p>
                <p>Prioridade: ${jobs[i].prioridade}</p>

                <button onclick="excluirJob(${i})">
                    Excluir
                </button>
            </div>
        `;
    }
}

function excluirJob(indice) {

    jobs.splice(indice, 1);

    mostrarJobs();
}