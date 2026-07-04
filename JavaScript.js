import { Battery } from "./class/battery.js"
import { Charger } from "./class/charger.js"


//Validar cuando se agarra una bateria que esta cargando en otro hemisferio
//ALmacena las baterias
const arrBateries = [
    {
        'battery': new Battery('VATRA', 1),
        'usage': false
    },
    {
        'battery': new Battery('VATRA', 1),
        'usage': false
    },
    {
        'battery': new Battery('Duracell', 1),
        'usage': false
    },
    {
        'battery': new Battery('Duracell', 3),
        'usage': false
    },
    {
        'battery': new Battery('XDBattery', 0),
        'usage': false
    },
    {
        'battery': new Battery('PikachuBattery', 1),
        'usage': false
    },
];


/* Almacena los id de los selectores de baterias */
const selectorBateries = [
    'selectorSlotOne',
    'selectorSlotTwo'
];

/* Renderiza las opciones en el select */
selectorBateries.forEach((el) => {
    const select = document.getElementById(el);
    arrBateries.forEach((b, i) => {
        const op = document.createElement('option');

        op.textContent = b.battery.getBatteryName;
        op.value = i;

        select.appendChild(op);
    });
});

/* Contiene las Keys del objeto que retorna la clase Chager en el metodo getHemisphere */
const keysHemisphere = [
    {
        'label': 'Hemisferio #1',
        'key': 'hemisphereOne'
    },
    {
        'label': 'Hemisferio #2',
        'key': 'hemisphereTwo'
    },
];
/* Contiene el la clase cargador */
const zapdosCharger = new Charger('Zapdos Charger');
/* Obtiene el selector con los dos hemisferios
ss */
const selectorHemisphere = document.getElementById('hemisphere');

/* Renderiza las opciones en el select */
keysHemisphere.forEach((el, i) => {
    const op = document.createElement('option');
    op.value = el.key;
    op.textContent = el.label;
    selectorHemisphere.appendChild(op);
});

/* Trae el boton para insertar baterias */
const putTheBatteries = document.getElementById('putTheBatteries');

putTheBatteries.addEventListener('click', () => {

    const indexValueOne = parseInt(document.getElementById(selectorBateries[0]).value)
    const indexValueTwo = parseInt(document.getElementById(selectorBateries[1]).value)

    if (arrBateries[indexValueOne].usage && arrBateries[indexValueTwo].usage) {
        alert('Desconecta las baterias.')
    } else {
        const batteryOne = arrBateries[indexValueOne].battery;
        const batteryTwo = arrBateries[indexValueTwo].battery;
        const hemisphere = zapdosCharger.getHemispheres[selectorHemisphere.value];

        /* Ver como mejoro lo de la clase ya que no me parece muy limpio usar las keys que me arroja charger como clases */
        const selectedHemisphere = document.querySelectorAll('.' + selectorHemisphere.value);

        //Establecemos las batarias en su ubicación
        hemisphere.setBatteryOne = batteryOne;
        hemisphere.setBatteryTwo = batteryTwo;

        //Restablece la clase en su estado inicial
        const className = selectorHemisphere.value + ' slots conected'

        //Cambiamos su clase y se aplica el estilo
        selectedHemisphere[0].className = className
        selectedHemisphere[1].className = className

        arrBateries[indexValueOne].usage = true
        arrBateries[indexValueTwo].usage = true
    }
});



const disconnectTheBatteries = document.getElementById('disconnectTheBatteries');
disconnectTheBatteries.addEventListener('click', () => {

    const indexValueOne = parseInt(document.getElementById(selectorBateries[0]).value)
    const indexValueTwo = parseInt(document.getElementById(selectorBateries[1]).value)

    if (arrBateries[indexValueOne].usage && arrBateries[indexValueTwo].usage) {
        const a = zapdosCharger.getHemispheres[selectorHemisphere.value];
        const selectedHemisphere = document.querySelectorAll('.' + selectorHemisphere.value);

        const className = selectorHemisphere.value + ' slots shadow'
        selectedHemisphere[0].className = className
        selectedHemisphere[1].className = className

        arrBateries[indexValueOne].usage = false
        arrBateries[indexValueTwo].usage = false

        a.disconnectTheBatteryOne();
        a.disconnectTheBatteryTwo();
    } else {
        alert('Estas baterias estan disponibles para usar.')
    }
});

const plugInTheCharger = document.getElementById('plugInTheCharger');
plugInTheCharger.addEventListener('click', () => {
    zapdosCharger.plugItIn();
})

const dischargeBatteries = document.getElementById('dischargeBatteries')
dischargeBatteries.addEventListener('click', () => {
    const indexValueOne = parseInt(document.getElementById(selectorBateries[0]).value);
    const indexValueTwo = parseInt(document.getElementById(selectorBateries[1]).value);

    if (arrBateries[indexValueOne].usage && arrBateries[indexValueTwo].usage) {
        alert('Antes debes desconectar las baterias, si las quieres descargar XD.')
    } else {
        const batteryOne = arrBateries[indexValueOne].battery;
        const batteryTwo = arrBateries[indexValueTwo].battery;

        batteryOne.discharge()
        batteryTwo.discharge()
    }

});