// class User {
//     email: string
//     name: string
//     city: string = ""
//     constructor(email: string, name: string) {
//         this.email = email,
//         this.name = name
//     }
// }
// Another way of writing the same class with less code
class User {
    constructor(email, name, userID) {
        this.email = email;
        this.name = name;
        this.userID = userID;
        this.readonlycity = "Ahmedabad";
    }
}
const jd = new User("jd@jd.com", "John Doe");
window.jd = jd;
export {};
//# sourceMappingURL=index.js.map