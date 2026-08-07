class Battery {
    #charge
    //La propiedad que limita la bateria a cargar no se puede modificar
    #levelBatteryLimit
    #nameBattery
    static #id = 0
    #id_battery
    #percentage
    constructor(nameBattery, levelBattery) {
        this.#nameBattery = nameBattery
        this.#charge = levelBattery
        this.#id_battery = Battery.#idGenerator()
        this.#levelBatteryLimit = 5
        this.#percentage = 0
    }

    static #idGenerator() {
        return Battery.#id += 1;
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
            this.#charge = 0
            console.log(this.#charge);
        }
    }


    #claculatePercentage(){
        return (this.#charge * 100) / this.#levelBatteryLimit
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
    get getId() {
        return this.#id_battery
    }

    get getInfo(){
        return {
            'name' : this.#nameBattery,
            'id_battery' : this.#id_battery,
            'limit' : this.#levelBatteryLimit,
            'level' : this.#charge,
            'percentage' : this.#claculatePercentage()
        }
    }
}

export { Battery }