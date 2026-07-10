import { Hemisphere } from "./hemisphere.js"

class Charger {
    #hemisphereOne
    #hemisphereTwo
    #name
    #conected
    constructor(nameCharger) {
        this.#name = nameCharger
        this.#hemisphereOne = new Hemisphere('hemisphereOne')
        this.#hemisphereTwo = new Hemisphere('hemisphereTwo')//Validar que la nomneclatura contenga hemisphere (opcional)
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

    //Methods
    plugItIn() {
        const a = [
            this.#hemisphereOne,
            this.#hemisphereTwo
        ]
        a.forEach((el) => {
            el.electricityLine()
        })
    }
}

export { Charger }