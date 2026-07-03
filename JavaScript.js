import { Battery } from "./class/battery.js"
import { Charger } from "./class/charger.js"


//Validar cuando se agarra una bateria que esta cargando en otro hemisferio
//ALmacena las baterias
const arrBateries = [
    new Battery('VATRA', 1),
    new Battery('VATRA', 1),
    new Battery('Duracell', 1),
    new Battery('Duracell', 3),
    new Battery('XDBattery', 0),
    new Battery('PikachuBattery', 4),
];

const selectorBateries = [
    'selectorSlotOne',
    'selectorSlotTwo'
];

selectorBateries.forEach((el) => {
    const select = document.getElementById(el);
    arrBateries.forEach((b, i) => {
        const op = document.createElement('option');

        op.textContent = b.getBatteryName;
        op.value = i;

        select.appendChild(op)
    })
});

const zapdosCharger = new Charger('Zapdos Charger')
const slectorHemisphere = document.getElementById('hemisphere')

for (const key in zapdosCharger.getHemisphere) {
    if (!Object.hasOwn(zapdosCharger.getHemisphere, key)) continue;

    const element = zapdosCharger.getHemisphere[key];
    const op = document.createElement('option')
    op.textContent = element.getNameHemisphere
    op.value = key

    slectorHemisphere.appendChild(op)
}

