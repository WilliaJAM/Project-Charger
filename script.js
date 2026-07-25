import { Battery } from "./class/battery.js"
import { Charger } from "./class/charger.js"


//Validar cuando se agarra una bateria que esta cargando en otro hemisferio
//ALmacena las baterias
const arrBateries = [
    {
        'battery': new Battery('VATRA', 1),
        'usage': false,
    },
    {
        'battery': new Battery('VATRA', 1),
        'usage': false
    },
    {
        'battery': new Battery('Duracell', 5),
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
        'battery': new Battery('PikachuBattery', 2),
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

//Controla la introduccón de las baterias
putTheBatteries.addEventListener('click', () => {

    const indexValueOne = parseInt(document.getElementById(selectorBateries[0]).value)
    const indexValueTwo = parseInt(document.getElementById(selectorBateries[1]).value)

    const batteryOne = arrBateries[indexValueOne];
    const batteryTwo = arrBateries[indexValueTwo];

    const hemisphere = zapdosCharger.getHemispheres[selectorHemisphere.value];

    if (indexValueOne == indexValueTwo) {
        alert('Estas ocupando la misma bateria.');
        return
    };

    if (batteryOne.usage && batteryTwo.usage) {
        alert('Ambas baterias estan ocupadas.');
        return
    };

    if (batteryOne.usage) {
        alert(`La bateria número #1 con el nombre: ${batteryOne.battery.getBatteryName}, está siendo ocupada en otro hemisferio.`)
        return
    };

    if (batteryTwo.usage) {
        alert(`La bateria número #2 con el nombre: ${batteryTwo.battery.getBatteryName}, está siendo ocupada en otro hemisferio.`)
        return
    }

    if (!(hemisphere.getconnectedBateries['conectedSlotOne'] && hemisphere.getconnectedBateries['conectedSlotTwo'])) {

        const selectedHemisphere = document.querySelectorAll('.' + selectorHemisphere.value);

        //Establecemos las batarias en su ubicación
        hemisphere.setBatteryOne = batteryOne.battery;
        hemisphere.setBatteryTwo = batteryTwo.battery;

        //Restablece la clase en su estado inicial
        const className = selectorHemisphere.value + ' slots conected'

        //Cambiamos su clase y se aplica el estilo
        selectedHemisphere[0].className = className
        selectedHemisphere[1].className = className

        batteryOne.usage = true
        batteryTwo.usage = true

        zapdosCharger.electricCurrentFlow()

        return
    } else {
        alert('Este hemisferios ya esta ocupado.')
    }
});



const disconnectTheBatteries = document.getElementById('disconnectTheBatteries');
disconnectTheBatteries.addEventListener('click', () => {

    const indexValueOne = parseInt(document.getElementById(selectorBateries[0]).value)
    const indexValueTwo = parseInt(document.getElementById(selectorBateries[1]).value)

    const batteryOne = arrBateries[indexValueOne]
    const batteryTwo = arrBateries[indexValueTwo]


    const hemisphere = zapdosCharger.getHemispheres[selectorHemisphere.value];
    const selectedHemisphere = document.querySelectorAll('.' + selectorHemisphere.value);

    const className = selectorHemisphere.value + ' slots shadow';

    if (indexValueOne == indexValueTwo) {
        alert('Estas ocupando la misma bateria.');
        return
    };

    //Valida si ambas estan conectadas.

    if (hemisphere.getconnectedBateries['conectedSlotOne'] && hemisphere.getconnectedBateries['conectedSlotTwo']) {
        //Muestra la desconexción de forma visual
        selectedHemisphere[0].className = className
        selectedHemisphere[1].className = className

        for (const key in hemisphere.getBatteries) {
            if (!Object.hasOwn(hemisphere.getBatteries, key)) continue;

            const element = hemisphere.getBatteries[key];

            console.log(element.getId);

            arrBateries.find((el) => {
                return el.battery.getId === element.getId
            }).usage = false

        }
        //Desconexción con el hemisferio
        hemisphere.disconnectTheBatteryOne();
        hemisphere.disconnectTheBatteryTwo();
        return
    } else {
        alert('Este hemisferio esta vacio.')
    }
});

const plugInTheCharger = document.getElementById('plugInTheCharger');
plugInTheCharger.addEventListener('click', () => {
    //Primero establecemos el valor simulando la conexión.
    zapdosCharger.conectTheCharger();
    zapdosCharger.electricCurrentFlow();
})

const unplugTheCharger = document.getElementById('unplugTheCharger');
unplugTheCharger.addEventListener('click', () => {
    //Primero establecemos el valor simulando la conexión.
    zapdosCharger.disconectTheCharger();
})

const dischargeBatteries = document.getElementById('dischargeBatteries')
dischargeBatteries.addEventListener('click', () => {
    for (const element of arrBateries) {
        if (element.usage) {
            continue
        }

        if (element.battery.getLevelBattery === 0) {
            continue
        }

        element.battery.discharge()
    }
});


// Pinta las baterias en la interfaz

const batteries = document.getElementById('batteries');

const btn = document.getElementById('openModalBtn')
btn.addEventListener('click', () => {

    batteries.innerHTML = ''

    arrBateries.forEach((el) => {

        const {name, percentage} = el.battery.getInfo

        const div = document.createElement('div');

        const nameNode = document.createElement('span');

        if (name.length > 10) {
            nameNode.textContent = name.slice(0, 7) + '...'
        } else {
            nameNode.textContent = name
        }

        let indicatorClass = ''

        if(percentage >= 70 && percentage <= 100){
            indicatorClass  = 'full'
        }

        if(percentage < 70 && percentage >= 30){
            indicatorClass = 'mid'
        }

        if(percentage < 30 && percentage >= 0){
            indicatorClass = 'empty'
        }

        div.appendChild(nameNode)

        div.className = 'batteryContent ' + indicatorClass
        batteries.appendChild(div)
    });
})