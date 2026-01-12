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
    
    // private _courseCount = 1
    
    // protected means it can be accessed in this class and in the child classes but not outside the class and private means it can be accessed only in this class
    protected _courseCount = 1

    private readonlycity: string = "Ahmedabad"

    constructor(
        public email: string,
        public name: string,
        private userID?: number,
        ) {
    }
    
    // Getters and setters are used to access private properties outside the class

    get getAppleEmail(): string {
        return `apple${this.email}`
    }

    get courseCount(): number {
        return this._courseCount
    }

    // You cannot create a setter for a readonly property
    // You can create a setter for other private properties
    // You can have logic inside the setter but cannot return anything 
    // and cannot write like: number or void or string after courseNum
    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error("Course count should be more than 1")
        }
        this._courseCount = courseNum
    }
}

class SubUsee extends User {
    
    isFamily: boolean = true
    changeCourseCount() {
        this._courseCount = 4
    }
}

const jd = new User("jd@jd.com", "John Doe");
(window as any).jd = jd;