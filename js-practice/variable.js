function testVar() {
    if (true) {
        var x = 10;
    }
    console.log(x); // 10 (accessible)
}

function testLet() {
    if (true) {
        let y = 20;
    }
    console.log(y); // Error! y is not defined
}