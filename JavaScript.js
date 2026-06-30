class Battery {
    #charge
    //La propiedad que limita la bateria a cargar no se puede modificar
    #levelBatteryLimit
    constructor(nameBattery, levelBattery) {
        this.nameBattery = nameBattery
        this.#charge = levelBattery
        this.#levelBatteryLimit = 5
        this.porcentage = 0
    }

    electricity() {
        if (this.#charge <= this.#levelBatteryLimit) {
            this.#charge += 1
        }
    }

    discharge() {
        this.#charge = this.#charge - this.#charge
    }

    get getLevelBattery() {
        return this.#charge
    }
    get getlevelBatteryLimit() {
        return this.#levelBatteryLimit
    }
}

class Hemisphere {
    #batteryOne
    #batteryTwo
    #conectedSlotOne
    #conectedSlotTwo
    #nameHemisphere
    constructor(nameHemisphere) {
        //Crea los dos objetos de bateria
        this.#nameHemisphere = nameHemisphere
        this.#batteryOne = null
        this.#batteryTwo = null
        //Estas dos propiedades indican si estan conectadas la baterias
        this.#conectedSlotOne = false
        this.#conectedSlotTwo = false
    }
    //Controla el la carga de la bateria y para de enviarle carga si esta al 100%
    #chargeTheBattery() {
        while (this.#batteryOne.getLevelBattery < this.#batteryOne.getlevelBatteryLimit || this.#batteryTwo.getLevelBattery < this.#batteryTwo.getlevelBatteryLimit) {
            if (this.#batteryOne.getLevelBattery < this.#batteryOne.getlevelBatteryLimit) {
                this.#batteryOne.electricity()
            }

            if (this.#batteryTwo.getLevelBattery < this.#batteryTwo.getlevelBatteryLimit) {
                this.#batteryTwo.electricity()
            }
            console.log('Cargando...');
        }
    }

    #conectedBatteryMethod() {
        if (this.#conectedSlotOne && this.#conectedSlotTwo) {
            this.#chargeTheBattery()
        }
    }

    connectBatteryOne() {
        if (this.#batteryOne != null) {
            this.#conectedSlotOne = !this.#conectedSlotOne
            this.#conectedBatteryMethod()
        } else {
            throw new Error('No es una bateria en este slot')
        }
    }
    connectBatteryTwo() {
        if (this.#batteryTwo != null) {
            this.#conectedSlotTwo = !this.#conectedSlotTwo
            this.#conectedBatteryMethod()
        } else {
            throw new Error('No es una bateria en este slot')
        }
    }
    get getconnectedBateries() {
        return {
            'conectedSlotOne': this.#conectedSlotOne,
            'conectedSlotTwo': this.#conectedSlotTwo
        }
    }
    get getNameHemisphere() {
        return this.#nameHemisphere
    }
    get getLevelBatteries() {
        return {
            'batteryOne': this.#batteryOne.getLevelBattery,
            'batteryTwo': this.#batteryTwo.getLevelBattery
        }
    }

    //Hacer validación para recibir una bateria y no cualquier cosa
    set setBatteryOne(battery) {
        if (battery instanceof Battery) {
            this.#batteryOne = battery
        } else {
            throw new Error('Slot uno, no es una bateria')
        }
    }

    set setBatteryTwo(battery) {
        if (battery instanceof Battery) {
            this.#batteryTwo = battery
        } else {
            throw new Error('Slot dos, no es una bateria')
        }
    }
}
class Charger{
    #hemisphereOne
    #hemisphereTwo
    #name
    constructor(nameCharger){
        this.#name = nameCharger
        this.#hemisphereOne = new Hemisphere('hemisphereOne')
        this.#hemisphereTwo = new Hemisphere('hemisphereTwo')//Validar que la nomneclatura contenga hemisphere (opcional)
    }

    get getHemisphere(){
        return {
            hemisphereOne : this.#hemisphereOne,
            hemisphereTwo : this.#hemisphereTwo
        }
    }

    get getHemisphereOne(){
        return this.#hemisphereOne
    }

    get getHemisphereTwo(){
        return this.#hemisphereTwo
    }

}

//Hemisferio 1
const hemisphereOne = new Hemisphere('hemisphereOne')
//Hemisferio 2
const hemisphereTwo = new Hemisphere('hemisphereTwo')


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


//Se encarga de establecer el evento para cargar las baetrias
arrayWithObject.forEach((el, i) => {
    if (el.buttons.length == 2) {

        //Valida que si el boton en el slot es el valido
        if (el.buttons[0].toLocaleLowerCase().includes(el.class.getNameHemisphere.toLocaleLowerCase()) && el.buttons[0].toLocaleLowerCase().includes('batteryOne'.toLocaleLowerCase())) {

            const buttonOne = document.getElementById(el.buttons[0])

            buttonOne.addEventListener('click', () => {
                el.class.connectBatteryOne()
                if (el.class.getconnectedBateries.conectedSlotOne) {
                    buttonOne.className = 'batteryConected'
                } else {
                    buttonOne.className = 'batteryDisconected'
                }
                //Hacar la funcionalidad de ver la carga actual de la bateria. Que se refleje en los botones.
                buttonOne.textContent = el.class.getLevelBatteries.batteryOne
            })
        } else {
            throw new Error(`Error en el boton uno:
                - Siga la nomenclatura
                - Revisar si es el hemisferio correcto`)
        }
        if (el.buttons[1].toLocaleLowerCase().includes(el.class.getNameHemisphere.toLocaleLowerCase()) && el.buttons[1].toLocaleLowerCase().includes('batteryTwo'.toLocaleLowerCase())) {

            const buttonTwo = document.getElementById(el.buttons[1])
            buttonTwo.addEventListener('click', () => {
                el.class.connectBatteryTwo()
                if (el.class.getconnectedBateries.conectedSlotTwo) {
                    buttonTwo.className = 'batteryConected'
                } else {
                    buttonTwo.className = 'batteryDisconected'
                }
                buttonTwo.textContent = el.class.getLevelBatteries.batteryOne
            })
        } else {
            throw new Error(`Error en el boton dos:
                - Siga la nomenclatura
                - Revisar si es el hemisferio correcto`)
        }
    } else {
        throw new Error(`Hay mas de dos elemento dentro del arreglo en la propiedad buttons: ${el.buttons}`)
    }
})


//Tareas pendienntes
/*
Numero 1: En la clase Hemisphere, hacer validación de las baterias si son baterias o si son objetos validos (). ✅
Numero 1.1: Cuando cliqueo en las baterias pasan y me da error, hacer validación para que no se ejecute y evite ese error. ✅

Numero 2: Cmabiar la logica completa de los selectores, ya que para un solo cargardor necesito de un monton de elementos
se podria corregir haciendo un selecto universal. que escoja que hemisferio quiero y que baterias quiero poner. ✅

Numero 3: Un solo boton para poner las baterias.

Numero 4: Validar cuando se agarra una bateria que esta cargando en otro hemisferio, osea hacer que el sistema detecte que una bateria ya se esta usando
en otro hemisperio u slot (mejor dihco esta ocupada).

Numero 5: Crear clase cargador para lamacenar los dos hemisferios.

Numero 6: Hacer la logica para descargar las baterias.

Numero 7: En el arreglo que contiene los id de los slots debemos hacer la validacion o mejora cuando por error se duplico o si ya se establecio 
logica para el hemisferio.

Numero 8: Restructurar logica para desconectar la bateria para desocupar el slot. (La actual no nos sirve)

Numero 9: Hacerotra clase que almacene los hemisferios y los botones ya que no hay algo automatico para generar lo botones ya que obligo al dev a crearlos.

Nota: Cuando terminemos de crear todas las funcionalidades debemos observar para optimizar el codigo, pero por lo pronto enfoquemonos en crear lo pendiente y
por ultimo optimizamos.

*/


const charger =  new Charger('NaN')
//Preparar las baterias par cargarlas
charger.getHemisphereOne.setBatteryOne = arrBateries[3]
charger.getHemisphereOne.setBatteryTwo = arrBateries[1]


//Cargar baterias
charger.getHemisphereOne.connectBatteryOne() //Falta un metodo par adesconectar las baterias
charger.getHemisphereOne.connectBatteryTwo()
