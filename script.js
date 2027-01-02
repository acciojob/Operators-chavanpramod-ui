//your JS code here. If required.
document.getElementById("calculate").addEventListener("click", () => {
	const num1 = parseFloat(document.getElementById("num1").value);
	const num2 = parseFloat(document.getElementById("num2").value);
	const operator = document.getElementById("operator").value;
	const resultDiv = document.getElementById("result");

	let result;

	switch (operator) {
		case "+":
			result = num1 + num2;
			break;
		case "-":
			result = num1 - num2;
			break;
		case "*":
			result = num1 * num2;
			break;
		case "/":
			result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
			break;
	}

	resultDiv.textContent = result;
});

document.getElementById("change_text").addEventListener("click", () => {
	const newTexts = ["Bye", "Good Bye", "To", "Your", "Class"];
	const divisions = document.querySelectorAll(".division");

	divisions.forEach((div, index) => {
		div.textContent = newTexts[index];
	});
});