var rs = require("readline-sync");

function calculateNumbers(getOperator, num1, num2) {
	if (getOperator === "+") {
		return num1 + num2;
	} else if (getOperator === "-") {
		return num1 - num2;
	} else if (getOperator === "*") {
		return num1 * num2;
	} else if (getOperator === "/") {
		return num1 / num2;
	}
}

function getNumbers(order, getOperator) {
	return rs.questionInt(
		`What is the ${order} number you'd like to ${getOperator}?`,
		{ limitMessage: "This is not a valid number, try again!" }
	);
}
var getOperator = rs.question(
	"What operation would you like to perform today ?",
	{ limit: ["+", "-", "*", "/"], limitMessage: "This is not a valid operator." }
);
var num1 = getNumbers("first", getOperator);
var num2 = getNumbers("second", getOperator);

var sum = calculateNumbers(getOperator, num1, num2);
console.log("And here is your answer, " + sum + "!!");
