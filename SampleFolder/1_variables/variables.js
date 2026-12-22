// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";


{
    // Block scope
    var blockVar = "I'm a block-scoped var";
    let blockLet = "I'm a block-scoped let";
    const blockConst = "I'm a block-scoped const";
}

// Global scope
console.log(globalVar); // Output: "I'm a global variable"
console.log(globalLet); // Output: "I'm also global, but scoped with let"
console.log(globalConst); // Output: "I'm a global constant"

//Block Scope
// console.log(blockVar); // Outputs because var can be accessed outside of its block scope
// console.log(blockLet); // Won't output because let is block-scoped

function show() {
    var functionVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped let";
    const functionConst = "I'm a block-scoped const";

    console.log(functionVar);
    console.log(functionLet);
    console.log(functionConst);
}
show();

// console.log(functionVar); // Throws ReferenceError
// console.log(functionLet); // Throws ReferenceError
// console.log(functionConst); // Throws ReferenceError

function testBlockScope() {
    {
        var fVar = "fVar";
        let fLet = "fLet";
        const fConst = "fConst";

        fVar = "fVar modified"; // Modifying the value of fVar 
        fLet = "fLet modified"; // Modifying the value of fLet
        // fConst = "fConst modified"; // This will throw an error because fConst is a constant and cannot be reassigned
    }
    console.log(fVar); // Outputs: "fVar modified"
    // console.log(fLet); // Throws ReferenceError
    // console.log(fConst); // Throws ReferenceError
}
testBlockScope();
