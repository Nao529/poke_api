export default class Pokemon {
    #obj = {};
    constructor(obj={},szuloElem){
        console.log(obj);
        this.#obj = obj;
        this.szuloElem = szuloElem;
        this.megjelenit();
        this.kattintasEsemeny();
    }
    megjelenit(){
        let kod = `
        <div>
            <img class="pokeImg" src="${this.#obj.sprites.front_default}" alt="">
        </div>`;
        this.szuloElem.insertAdjacentHTML("beforeend", kod);
    }
    kattintasEsemeny(){
        const KepKATT = document.querySelector(".pokeImg");
        console.log(KepKATT);
        KepKATT.addEventListener("click", ()=> {
            const sajatEsemeny = new CustomEvent("kattintEsemeny", {
                detail: this.#obj
            });
            window.dispatchEvent(sajatEsemeny);
        });
    }
}