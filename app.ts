class Tarefa{
    titulo: string;
    descricao: string;
    dataCriacao: Date;
    concluida: boolean;

    static listaTarefas = document.getElementById("lista-tarefas") as HTMLDivElement;

    constructor(titulo:string, descricao:string){
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }

    renderizar(): HTMLElement {
        const div = document.createElement('div');
        div.classList.add("tarefa");

        const h3 = document.createElement('h3');
        h3.textContent = this.titulo;

        const p = document.createElement('p');
        p.textContent = this.descricao;

        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.addEventListener("change", () => {
            this.concluida = checkbox.checked;

            if (this.concluida){
                div.classList.add("concluida");
            }
            else{
                div.classList.remove("concluida");
            }

        });

        const data = document.createElement("small");
        data.textContent = this.dataCriacao.toLocaleString();

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("botao-excluir");
        botaoExcluir.addEventListener("click", () => {

        const botaoConfirmar = document.createElement("button");
        botaoConfirmar.textContent = "Confirmar";
        botaoConfirmar.classList.add("botao-confirmar");

        const botaoCancelar = document.createElement("button");
        botaoCancelar.textContent = "Cancelar";
        botaoCancelar.classList.add("botao-cancelar");

        div.appendChild(botaoConfirmar);
        div.appendChild(botaoCancelar);

        botaoExcluir.disabled = true;

        botaoConfirmar.addEventListener("click", () => {
        div.remove();
    });

    botaoCancelar.addEventListener("click", () => {
        botaoConfirmar.remove();
        botaoCancelar.remove();
        botaoExcluir.disabled = false;
    });

});

        div.appendChild(h3);
        div.appendChild(p);
        div.appendChild(checkbox);
        div.appendChild(botaoExcluir);
        div.appendChild(data);

        return div;
    }
}

const campoTitulo = document.getElementById("campo-titulo") as HTMLInputElement;
const campoDescricao = document.getElementById("campo-descricao") as HTMLInputElement;
const botaoAdicionar = document.getElementById("Botao-Adicionar") as HTMLButtonElement;

botaoAdicionar.addEventListener("click", () => {
    const titulo = campoTitulo.value.trim();
    const descricao = campoDescricao.value.trim();

    if (!titulo) {
        alert("Digite um título!");
        return;
    }

    const tarefa = new Tarefa(titulo, descricao);

    Tarefa.listaTarefas.appendChild(tarefa.renderizar());

    campoTitulo.value = "";
    campoDescricao.value = "";
});