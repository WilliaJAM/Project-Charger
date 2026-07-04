class Battery {
    #charge
    //La propiedad que limita la bateria a cargar no se puede modificar
    #levelBatteryLimit
    #nameBattery
    constructor(nameBattery, levelBattery) {
        this.#nameBattery = nameBattery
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
        if (this.#charge == 0) {
            console.warn('Bateria descargada.')
        } else {
            console.log(this.#charge);
            this.#charge = this.#charge - this.#charge
        }
    }

    get getLevelBattery() {
        return this.#charge
    }
    get getlevelBatteryLimit() {
        return this.#levelBatteryLimit
    }
    get getBatteryName() {
        return this.#nameBattery
    }
}

export { Battery }