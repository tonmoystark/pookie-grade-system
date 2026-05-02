const seeResult = document.querySelector("#result");
const data = document.querySelector(".data");
const input = document.querySelectorAll(".input");

seeResult.addEventListener("click", () => {
    let total = 0;
    let isValid = true;
    let isFail = false; // Flag to check if any subject has less than 33

    input.forEach((val) => {
        let value = Number(val.value);

        if (!isNaN(value) && val.value !== "") {
            total += value;
            if (value < 33) {
                isFail = true; // Mark as fail if any subject score is less than 33
            }
        } else {
            isValid = false;
        }
    });

    if (isValid) {
        const totalMarks = input.length * 100; // Assuming each subject has a maximum of 100 marks
        const percentage = (total / totalMarks) * 100;
        let overallGrade;

        if (isFail) {
            overallGrade = "F (Fail)"; // Overall grade is Fail if any subject score is less than 33
        } else {
            overallGrade = calculateGrade(percentage); // Calculate overall grade otherwise
        }

        data.classList.remove("content");
        data.querySelector(".total").textContent = `Your Total Score is ${total}`;
        data.querySelector(".grade").textContent = `Your Overall Grade is ${overallGrade}`;

        // Display individual grades
        input.forEach((val) => {
            const subject = val.id; // Get the subject name from the input's id (e.g., "Bangla", "English")
            const score = Number(val.value);
            const subjectGrade = calculateGrade(score);

            // Find the corresponding paragraph for the subject
            const subjectParagraph = data.querySelector(`.${subject.toLowerCase()}`);
            if (subjectParagraph) {
                subjectParagraph.textContent = `Your Grade in ${subject} is ${subjectGrade}`;
            }
        });
    } else {
        alert("Please enter valid numbers in all fields.");
    }
});

function calculateGrade(score) {
    if (score >= 80) return "A+";
    if (score >= 75) return "A";
    if (score >= 70) return "A-";
    if (score >= 65) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    if (score >= 33) return "E"; // You can add this if needed
    return "F (Fail)";
}