import Pokemon from "./Pokemon.js";
import Services from "./Services.js";
import Info from "./Info.js";

const SZULOELEM = document.querySelector(".szuloelem");
const VEGPONT = "https://pokeapi.co/api/v2/pokemon-form/12";
const ADATOKELEM = document.querySelector(".adatok");

const services = new Services();
services.getData(VEGPONT, pokeKep);

function pokeKep(data){
    console.log(data);
    new Pokemon(data, SZULOELEM);
}
window.addEventListener("kattintEsemeny", function(event) {
    new Info(event.detail, ADATOKELEM);
})
