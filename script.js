import { Battery } from "./class/battery.js"
import { Charger } from "./class/charger.js"


//Validar cuando se agarra una bateria que esta cargando en otro hemisferio
//ALmacena las baterias
const arrBateries = [
    {
        'battery': new Battery('VARTA', 1),
        'usage': false,
    },
    {
        'battery': new Battery('VARTA', 1),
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
        'key': 'hemisphereOne',
        'indicator': 'indicatorHemisphereOne'
    },
    {
        'label': 'Hemisferio #2',
        'key': 'hemisphereTwo',
        'indicator': 'indicatorHemisphereTwo'
    },
];
/* Contiene el la clase cargador */
const zapdosCharger = new Charger('Zapdos Charger');
/* Obtiene el selector con los dos hemisferios*/
const selectorHemisphere = document.getElementById('hemisphere');

/* Renderiza las opciones en el select */
keysHemisphere.forEach((el, i) => {
    const op = document.createElement('option');
    op.value = i;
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


    const { key, indicator } = keysHemisphere[parseInt(selectorHemisphere.value)]
    const hemisphere = zapdosCharger.getHemispheres[key];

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

        const selectedHemisphere = document.querySelectorAll('.' + key);

        //Establecemos las baterias en su ubicación
        hemisphere.setBatteryOne = batteryOne.battery;
        hemisphere.setBatteryTwo = batteryTwo.battery;

        //Restablece la clase en su estado inicial
        const className = key + ' slots conected verticalText'

        //Cambiamos su clase y se aplica el estilo
        const [selectedHemisphereOne, selectedHemisphereTwo] = selectedHemisphere;

        selectedHemisphereOne.className = className
        verticalText(selectedHemisphereOne, batteryOne.battery.getBatteryName)


        selectedHemisphereTwo.className = className
        verticalText(selectedHemisphereTwo, batteryTwo.battery.getBatteryName)

        batteryOne.usage = true
        batteryTwo.usage = true

        //Muestra la conexión del cargador y las baterias.
        indicators()
        //Ejecuta el metodo para cargar  las baterias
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


    const { key, indicator } = keysHemisphere[parseInt(selectorHemisphere.value)]

    const hemisphere = zapdosCharger.getHemispheres[key];
    const selectedHemisphere = document.querySelectorAll('.' + key);

    const className = key + ' slots shadow';

    if (indexValueOne == indexValueTwo) {
        alert('Estas ocupando la misma bateria.');
        return
    };

    //Valida si ambas estan conectadas.
    if (hemisphere.getconnectedBateries['conectedSlotOne'] && hemisphere.getconnectedBateries['conectedSlotTwo']) {


        //Muestra la desconexción de forma visual
        const [selectedHemisphereOne, selectedHemisphereTwo] = selectedHemisphere;
        selectedHemisphereOne.className = className
        selectedHemisphereOne.textContent = ''
        selectedHemisphereTwo.className = className
        selectedHemisphereTwo.textContent = ''

        for (const key in hemisphere.getBatteries) {
            if (!Object.hasOwn(hemisphere.getBatteries, key)) continue;

            const element = hemisphere.getBatteries[key];

            // Actualizamos su uso.
            arrBateries.find((el) => {
                return el.battery.getId === element.getId
            }).usage = false
        }
        //Desconexción con el hemisferio
        hemisphere.disconnectTheBatteryOne();
        hemisphere.disconnectTheBatteryTwo();
        indicators()

        return
    } else {
        alert('Este hemisferio esta vacio.')
    }
});

const plugInTheCharger = document.getElementById('plugInTheCharger');
plugInTheCharger.addEventListener('click', () => {
    zapdosCharger.conectTheCharger();
    zapdosCharger.electricCurrentFlow();
    indicators()
})

const unplugTheCharger = document.getElementById('unplugTheCharger');
unplugTheCharger.addEventListener('click', () => {
    //Primero establecemos el valor simulando la conexión.
    zapdosCharger.disconectTheCharger();
    indicators()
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

        const { name, percentage } = el.battery.getInfo

        const div = document.createElement('div');

        const nameNode = document.createElement('span');

        let indicatorClass = ''

        if (percentage >= 70 && percentage <= 100) {
            indicatorClass = 'full'
        }

        if (percentage < 70 && percentage >= 30) {
            indicatorClass = 'mid'
        }

        if (percentage < 30 && percentage >= 0) {
            indicatorClass = 'empty'
        }

        div.appendChild(nameNode)

        div.className = 'batteriesInfo ' + indicatorClass;
        verticalText(div, name);

        batteries.appendChild(div)
    });
});

function indicators() {
    const hemispheres = zapdosCharger.getHemispheres;

    if (!zapdosCharger.getConectedChargerValue) {
        keysHemisphere.forEach((el) => {
            const indicatorLight = document.getElementById(el.indicator);
            indicatorLight.className = 'indicator off';
        });
        return;
    };

    for (const key in hemispheres) {
        if (!Object.hasOwn(hemispheres, key)) continue;

        const element = hemispheres[key];

        const indicatorLight = document.getElementById(keysHemisphere.find((el) => {
            return el.key == element.getNameHemisphere
        }).indicator);

        const { conectedSlotOne, conectedSlotTwo } = element.getconnectedBateries;

        if (conectedSlotOne && conectedSlotTwo) {
            indicatorLight.className = 'indicator on';
        } else {
            indicatorLight.className = 'indicator off';
        };
    };
};

function verticalText(el, text) {

    let txt = text;

    if (txt.length > 10) {
        txt = txt.slice(0, 7) + '...';
    };

    el.textContent = txt;
    el.className = el.className + ' textAling verticalText';
}