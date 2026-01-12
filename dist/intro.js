let greetings = "hello world";
greetings.toLowerCase();
console.log(greetings);
// let userId: number = 334455;
let userId = 334455;
userId.toFixed();
// userId = "hitesh";
function addTwo(num) {
    // num.toUpperCase();
    return num + 2;
}
addTwo(5);
function signupUser(name, email, isPaid) { }
let loginUser = (name, email, isPaid = false) => { };
signupUser("JD", "jd@gmail.com", true);
loginUser("JD", "jdc@jdc.com");
function addThree(num) {
    // return "hello"
    return num + 3;
}
let myValue = addThree(5);
function consoleError(errmsg) {
    console.log(errmsg);
    // return "1";    as it is void function it cannot return anything
}
function handleError(errmsg) {
    throw new Error(errmsg);
}
function createuser({ name, isPaid }) { }
createuser({ name: "JD", isPaid: false });
function createCourse() {
    return { name: "reactjs", price: 399 };
}
// type bool = boolean  # for renaming default types
function userCreation(user) {
    return { name: "", email: "", isActive: true };
}
userCreation({ name: "", email: "", isActive: false });
let cricketer = {
    _id: "1234",
    name: "Sachin Tendulkar",
    runs: 34234,
    isCaptain: false
};
cricketer.runs = 40000;
const superHeroes = [];
// const heroPower: number[] = []
const heroPower = [];
superHeroes.push("Spiderman");
heroPower.push(2);
const allUser = [];
allUser.push({ name: "JD", isActive: false });
const MLModels = [
    [255, 255, 255],
    [124, 255, 221],
];
let score = 33;
score = 44;
score = "55";
let u = { name: "JD", id: 3344 };
u = { username: "admin", id: 3344 };
const data = [1, 2, 3];
const data2 = ["1", "2", "3"];
const data3 = ["1", "2", 3, true];
let seatAllotment;
seatAllotment = "aisle";
// seatAllotment = "crew" // error
// tuples
let tuser;
tuser = ["JD", 700, false]; // order needs to be followed; useful in API calls
let rgb = [255, 112, 55];
tuser[0] = "JDC";
rgb.push(200);
// we can restrict user's choice by using enums
var SeatChoice;
(function (SeatChoice) {
    SeatChoice[SeatChoice["AISLE"] = 22] = "AISLE";
    SeatChoice["MIDDLE"] = "m";
    SeatChoice["WINDOW"] = "w";
    SeatChoice[SeatChoice["FOURTH"] = 25] = "FOURTH";
})(SeatChoice || (SeatChoice = {}));
const mySeat = SeatChoice.AISLE;
// const user18: IUser = {dbID: 22, email: "jd@jd.com", userID: 3322, 
const user18 = { dbID: 22, email: "jd@jd.com", userID: 3322,
    githubToken: "github",
    role: "learner",
    startTrial: () => {
        return "trial started";
    },
    getCoupon: (name, off) => {
        return 10;
    }
};
// Difference between type and interface is that we can reopen interface but not type
// we can also extend interface but not type
// interface can only be used to define structure of object but type can be used to define any type
// a type cannot be changed after being created but interface can be changed by reopening it
export {};
//# sourceMappingURL=intro.js.map