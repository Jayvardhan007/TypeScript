// interface TakePhoto {
//     cameraMode: string,
//     filter: string,
//     burst: number
// }

// interface Story {
//     createStory(): void
// }

// // implements keyword is only used with interfaces

// class Instagram implements TakePhoto {
    
//     constructor(
//         public cameraMode: string,
//         public filter: string,
//         public burst: number
//     ) {}
// }

// class Youtube implements TakePhoto, Story{

//     constructor(
//         public cameraMode: string,
//         public filter: string,
//         public burst: number,
//         public short: string
//     ) {}

//     createStory(): void {
//         console.log("Story created")
//     }
// }


// Abstract classes

abstract class TakePhoto {

    constructor (
        public cameraMode: string,
        public filter: string
    ) {}

    abstract getSepia(): void

    getReelTimme(): number {
        return 8
    }
}

// Cannot create an instance of an abstract class
// const jd = new TakePhoto("test", "test");

class Instagram extends TakePhoto {

    constructor (
        public cameraMode: string,
        public filter: string,
        public burst: number
    ) {
        super(cameraMode, filter)
    }  

    getSepia(): void {
        console.log("Sepia")
    }
}

// The class which is inheriting the abstract class must implement all the abstract methods of the abstract class
const jd = new Instagram("test", "test", 3);

// Generics makes components reusable

const score: Array<number> = []
const names: Array<string> = []

function identityOne(val: boolean | number): boolean | number {
    return val
}

// Disadvantage of any is that we can take any type of value and return any type of value i.e. take number and return string which is not desired
function identityTwo(val: any) : any {
    return val
}

function identityThree<Type>(val: Type): Type {
    return val
}

identityThree(true)

function identityFour<T>(val: T): T{
    return val
}

interface Bottle {
    brand: string,
    price: number
}

identityFour<Bottle>({brand: "coke", price: 25})

// we write undefined in the return type because if we pass an array with less than 4 elements, it will return undefined
function getProductSearch<T>(products: T[]): T | undefined{
    const myIndex = 3
    return products[myIndex]
}

// Arrow function with generics
const getMoreSearchProducts = <T>(products: T[]): T | undefined=> {
    const myIndex = 4
    return products[myIndex]
}

// You can declare a type parameter that is constrained by another type parameter

interface Database {
    connection: string,
    username: string,
    password: string
}

// T, U - inputs, () - parameters, : object - return type
function anotherFunction<T, U extends Database>(valOne: T, valTwo: U): object {
    return {
        valOne,
        valTwo
    }
}

// anotherFunction(3, {connection: "test", username: "test", password: "test"})

interface Quiz {
    name: string,
    type: string
}

interface COurse {
    name: string, 
    author: string,
    subject: string
}

class Sellable<T> {
    public cart: T[] = []

    addToCart(product: T) {
        this.cart.push(product)
    }
}

// Type Narrowing

function detectType(val: number | string) {
    if (typeof val === "string") {
        return val.toLowerCase()
    }
    return val + 3
}

function provideID(id: string | null) {
    if (!id) {
        console.log("Please provide ID")
        return
    }
    id.toLowerCase()
}

function printAll(strs: string | string[] | null) {
    if (strs) {
        if (typeof strs === "object") {
            for (const s of strs) {
                console.log(s)
            }
        }
        else if (typeof strs === "string") {
            console.log(strs)
        }
    }
}

interface User {
    name: string,
    email: string
}

interface Admin {
    name: string,
    email: string,
    isAdmin: boolean
}

function isAdminAccount(account: User | Admin) {
    if ("isAdmin" in account) {
        return account.isAdmin
    }
    return false
}

// instanceof narrowing 
function logValue(x: Date | string) {
    if (x instanceof Date) {
        console.log(x.toUTCString())
    }
    else {
        console.log(x.toUpperCase())
    }
}

// type predicates

type Fish = {swim: () => void}
type Bird = {fly: () => void}

function isFish(pet: Fish | Bird): pet is Fish {

    // first pet as FIsh to tell typescript that we are treating pet as Fish type - type casting
    // then we check Fish has swim method or not 
    // if it has swim method then it is Fish type and not undefined

    // we write pet is Fish so instead of returning boolean, we are returning pet is actually Fish 
    return (pet as Fish).swim !== undefined
}

function getFood(pet: Fish | Bird) {
    if (isFish(pet)) {
        pet
        return "Fish Food"
    }
    else {
        pet
        return "Bird Food"
    }
}

// Discriminated Unions

interface Circle {
    kind: "circle",
    radius: number
}

interface Square {
    kind: "square",
    length: number
}

interface Rectangle {
    kind: "rectangle",
    length: number,
    width: number
}

type Shape = Circle | Square | Rectangle

function getArea(shape: Shape) {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2
    }
    else if (shape.kind === "square") {
        return shape.length ** 2
    }
    else if (shape.kind === "rectangle") {
        return shape.length * shape.width
    }
}

function getAreaSwitch(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2
        
        case "square":
            return shape.length ** 2
        
        case "rectangle":
            return shape.length * shape.width

        default:
            const _defaultForShape: never = shape
            return _defaultForShape
    }
}