class Tarefa{
    titulo: string;
    descricao: string;
    dataCriacao: Date;
    concluida: boolean;

    constructor(titulo:string, descricao:string){
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }

    renderizar(): HTMLElement {
        const div = document.createElement('div');

        const h3 = document.createElement('h3');
        h3.textContent = this.titulo;

        const p = document.createElement('p');
        p.textContent = this.descricao;

        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.checked = this.concluida;
        checkbox.addEventListener("change", () => {
            this.concluida = checkbox.checked;
        });

        div.appendChild(h3);
        div.appendChild(p);
        div.appendChild(checkbox);

        return div;
    }
}