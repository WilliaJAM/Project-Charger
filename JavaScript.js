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
]


let arrayWithObject = [
    {
        'class': new Charger('XD Chager F1'),
        'buttons': 0
    },
]//Validar si ya se creo o existe el hemisferio creado con sus eventos.


/* Selector de las baterias  (Mejorar estructura para soportar varios slots creados) Que pasaria si hay 3 slot*/
const selectInputsIdsHemisphereOne = [
    'batteryOne',
    'batteryTwo',
]


//Mejorar renderizado de opciones de los selects
selectInputsIdsHemisphereOne.forEach((el) => {
    const select = document.getElementById(el)
    arrBateries.forEach((a, i) => {
        const option = document.createElement('option')
        option.textContent = a.nameBattery
        option.value = i
        select.appendChild(option)
    })
})

const putBatteries = document.getElementById('putBatteries')
putBatteries.addEventListener('click', () => {
    const a = arrayWithObject[parseInt(document.getElementById('hemisphereSelector').value)].class
    a.setBatteryOne = arrBateries[parseInt(document.getElementById('batteryOne').value)]
    a.setBatteryTwo = arrBateries[parseInt(document.getElementById('batteryTwo').value)]
})

const hemisphereSelector = document.getElementById('hemisphereSelector')
arrayWithObject.forEach((el, i) => {
    const op = document.createElement('option')
    op.value = i
    op.textContent = el.class.getNameHemisphere
    hemisphereSelector.appendChild(op)
});

const charger =  new Charger('NaN')
//Preparar las baterias par cargarlas
charger.getHemisphereOne.setBatteryOne = arrBateries[3]
charger.getHemisphereOne.setBatteryTwo = arrBateries[1]


//Cargar baterias
charger.plugItIn()


