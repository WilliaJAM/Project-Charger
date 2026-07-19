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

    conectTheCharger() {
        if (this.#conected) {
            throw new Error('Ya esta conectada.')
        }
        this.#conected = true
        console.log('Conectado');
    }

    disconectTheCharger() {
        if (!this.#conected) {
            throw new Error('Ya esta desconectada.')
        }

        this.#conected = false
        console.log('Desconectado.');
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