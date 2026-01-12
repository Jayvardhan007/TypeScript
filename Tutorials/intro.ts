let greetings: string = "hello world";

greetings.toLowerCase();

console.log(greetings);

// let userId: number = 334455;
let userId = 334455;

userId.toFixed();
// userId = "hitesh";

function addTwo(num: number) {
    
    // num.toUpperCase();
    return num + 2
}

addTwo(5)

function signupUser(name: string, email: string, isPaid: boolean) {}

let loginUser = (name: string, email: string, isPaid: boolean = false) => {}

signupUser("JD", "jd@gmail.com", true);
loginUser("JD", "jdc@jdc.com");

function addThree(num: number) : number {
    // return "hello"
    return num + 3;
}

let myValue = addThree(5);

function consoleError(errmsg: string): void {
    console.log(errmsg);
    // return "1";    as it is void function it cannot return anything
}

function handleError(errmsg: string): never {
    throw new Error(errmsg);
}

function createuser({name, isPaid}: {name: string, isPaid: boolean}) {}

createuser({name: "JD", isPaid: false});

function createCourse():{name: string, price: number}{
    return {name: "reactjs", price: 399}
}

type User = {
    name: string,
    email: string,
    isActive: boolean
}

// type bool = boolean  # for renaming default types

function userCreation(user : User): User{
    return {name: "", email: "", isActive: true}
}

userCreation({name: "", email: "", isActive: false})

type cricketPlayer = {
    readonly _id: string,
    name: string,
    runs: number,
    isCaptain: boolean,
    isActive?: boolean      // ? means this property is optional
}

let cricketer: cricketPlayer = {
    _id: "1234",
    name: "Sachin Tendulkar",
    runs: 34234,
    isCaptain: false
}

cricketer.runs = 40000
// cricketer._id = "5678"   // cannot reassign as it is readonly

type cardNumber = {
    cardNumber: string
}

type cardDate = {
    cardDate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number
}

const superHeroes: string[] = []

// const heroPower: number[] = []
const heroPower: Array<number> = []

superHeroes.push("Spiderman")
heroPower.push(2)

type Users = {
    name: string,
    isActive: boolean
}

const allUser: Users[] = []

allUser.push({name: "JD", isActive: false}) 

const MLModels: number[][] = [
    [255, 255, 255],
    [124, 255, 221],
]

let score: number | string = 33

score = 44
score = "55"

type User2 = {
    name: string,
    id: number
}

type Admin = {
    username: string,
    id: number
}

let u: User2 | Admin = {name: "JD", id: 3344}

u = {username: "admin", id: 3344}

const data: number[] = [1,2,3]
const data2: string[] = ["1","2","3"]

const data3: (string | number | boolean)[] = ["1", "2", 3, true]

let seatAllotment: "aisle" | "middle" | "window"

seatAllotment = "aisle"
// seatAllotment = "crew" // error

// tuples

let tuser: [string, number, boolean]

tuser = ["JD", 700, false]    // order needs to be followed; useful in API calls

let rgb: [number, number, number] = [255, 112, 55]

tuser[0] = "JDC"

rgb.push(200)

// we can restrict user's choice by using enums

const enum SeatChoice {
    AISLE = 22,
    MIDDLE = "m",
    WINDOW = "w",
    FOURTH = 25
}

const mySeat = SeatChoice.AISLE

// interfaces

interface IUser {
    readonly dbID: number,
    email: string,
    userID: number,
    googleID?: string,
    startTrial(): string,     // after colon: we define return type of function
    getCoupon(couponname: string, value: number): number
}

interface IUser {            // reopening of interface
    githubToken: string
}

interface IAdmin extends IUser {
    role: "admin" | "ta" | "learner"
}

// const user18: IUser = {dbID: 22, email: "jd@jd.com", userID: 3322, 
const user18: IAdmin = {dbID: 22, email: "jd@jd.com", userID: 3322, 
    githubToken: "github",
    role: "learner",
    startTrial: () => {
        return "trial started"
    },
    getCoupon:(name: "jd10", off: 10) => {
        return 10
    }
}

// Difference between type and interface is that we can reopen interface but not type
// we can also extend interface but not type
// interface can only be used to define structure of object but type can be used to define any type
// a type cannot be changed after being created but interface can be changed by reopening it



export {}