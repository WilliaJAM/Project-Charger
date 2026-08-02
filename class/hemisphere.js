import { Battery } from "./battery.js"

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

    electricityLine() {
        if (this.#conectedSlotOne && this.#conectedSlotTwo) {
            this.#chargeTheBattery()
        } else {
            console.warn('Falta conectar unas baterias.');
        }
        //Caso en el que solo tengo una bateria conectada.
    }

    disconnectTheBatteryOne() {
        if (this.#conectedSlotOne) {
            this.#batteryOne = null
            this.#conectedSlotOne = false
        } else {
            throw new Error('No hay bateria en este hemisferio.')
        }
    }

    disconnectTheBatteryTwo() {
        if (this.#conectedSlotTwo) {
            this.#batteryTwo = null
            this.#conectedSlotTwo = false
        } else {
            throw new Error('No hay bateria en este hemisferio.')
        }
    }

    // Getter Methods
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

    get getBatteries() {
        return {
            'batteryOne': this.#batteryOne,
            'batteryTwo': this.#batteryTwo
        }
    }

    //Setters methods
    //Hacer validación para recibir una bateria y no cualquier cosa
    set setBatteryOne(battery) {
        if (this.#batteryOne != null) {
            console.warn('Ya hay una bateria conectada en el slot #1, desconectala!')
        } else {
            if (battery instanceof Battery) {
                this.#batteryOne = battery
                this.#conectedSlotOne = true
            } else {
                throw new Error('Slot uno, no es una bateria')
            }
        }
    }

    set setBatteryTwo(battery) {
        if (this.#batteryTwo != null) {
            console.warn('Ya hay una bateria conectada en el slot #2, desconectala!')
        } else {
            if (battery instanceof Battery) {
                this.#batteryTwo = battery
                this.#conectedSlotTwo = true
            } else {
                throw new Error('Slot dos, no es una bateria')
            }
        }
    }
}

export { Hemisphere }