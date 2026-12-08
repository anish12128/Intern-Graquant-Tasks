"use strict";
function createCounter() {
    let counterValue = 0;
    return {
        increment: function () {
            counterValue++;
        },
        getValue: function () {
            return counterValue;
        }, decriment() {
            counterValue--;
        }
    };
}
const counter1 = createCounter();
const counter2 = createCounter();
counter1.increment();
counter2.increment();
counter2.increment();
console.log(counter1.getValue());
console.log(counter2.getValue());
