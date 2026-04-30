export default class Info {
    #obj = {};
    constructor(obj={},szuloElem){
        this.#obj = obj;
        this.szuloElem = szuloElem;
        this.megjelenit();
    }
    megjelenit(){
        let kod = `
        <div>
            <h2>${this.#obj.name}</h2>
            <p>${this.#obj.order}</p>
            <p>${this.#obj.types[0].type.name}</p>
        </div>`;
        this.szuloElem.insertAdjacentHTML("beforeend", kod);
    }
}