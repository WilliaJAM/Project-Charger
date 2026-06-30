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

export {Hemisphere}