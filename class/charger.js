import { Hemisphere } from "./hemisphere.js"

class Charger {
    #hemisphereOne
    #hemisphereTwo
    #name
    #conected
    constructor(nameCharger) {
        this.#name = nameCharger
        this.#hemisphereOne = new Hemisphere('hemisphereOne')
        this.#hemisphereTwo = new Hemisphere('hemisphereTwo')
        this.#conected = false
    }

    //Getters Methods
    get getHemispheres() {
        return {
            'hemisphereOne': this.#hemisphereOne,
            'hemisphereTwo': this.#hemisphereTwo
        }
    }

    get getHemisphereOne() {
        return this.#hemisphereOne
    }

    get getHemisphereTwo() {
        return this.#hemisphereTwo
    }

    get getConectedChargerValue() {
        return this.#conected
    }

    conectTheCharger() {
        if (this.#conected) {
            throw new Error('Ya esta conectada.')
        }
        this.#conected = true
    }

    disconectTheCharger() {
        if (!this.#conected) {
            throw new Error('Ya esta desconectada.')
        }

        this.#conected = false
    }


    //Methods
    electricCurrentFlow() {
        if (!this.#conected) {
            throw new Error('No esta conectado el cargador.')
        }

        const a = [
            this.#hemisphereOne,
            this.#hemisphereTwo
        ];

        a.forEach((el) => {
            el.electricityLine()
        });
    }
}

export { Charger }