import { Hemisphere } from "./hemisphere.js"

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

export {Charger}