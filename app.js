var Tarefa = /** @class */ (function () {
    function Tarefa(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }
    Tarefa.prototype.renderizar = function () {
        var _this = this;
        var div = document.createElement('div');
        div.classList.add("tarefa");
        var h3 = document.createElement('h3');
        h3.textContent = this.titulo;
        var p = document.createElement('p');
        p.textContent = this.descricao;
        var checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.addEventListener("change", function () {
            _this.concluida = checkbox.checked;
            if (_this.concluida) {
                div.classList.add("concluida");
            }
            else {
                div.classList.remove("concluida");
            }
        });
        var data = document.createElement("small");
        data.textContent = this.dataCriacao.toLocaleString();
        var botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("botao-excluir");
        botaoExcluir.addEventListener("click", function () {
            var botaoConfirmar = document.createElement("button");
            botaoConfirmar.textContent = "Confirmar";
            botaoConfirmar.classList.add("botao-confirmar");
            var botaoCancelar = document.createElement("button");
            botaoCancelar.textContent = "Cancelar";
            botaoCancelar.classList.add("botao-cancelar");
            div.appendChild(botaoConfirmar);
            div.appendChild(botaoCancelar);
            botaoExcluir.disabled = true;
            botaoConfirmar.addEventListener("click", function () {
                div.remove();
            });
            botaoCancelar.addEventListener("click", function () {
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
    };
    Tarefa.listaTarefas = document.getElementById("lista-tarefas");
    return Tarefa;
}());
var campoTitulo = document.getElementById("campo-titulo");
var campoDescricao = document.getElementById("campo-descricao");
var botaoAdicionar = document.getElementById("Botao-Adicionar");
botaoAdicionar.addEventListener("click", function () {
    var titulo = campoTitulo.value.trim();
    var descricao = campoDescricao.value.trim();
    if (!titulo) {
        alert("Digite um título!");
        return;
    }
    var tarefa = new Tarefa(titulo, descricao);
    Tarefa.listaTarefas.appendChild(tarefa.renderizar());
    campoTitulo.value = "";
    campoDescricao.value = "";
});
