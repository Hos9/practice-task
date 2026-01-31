let subjectMarks = [75.25, 65, 80, 35.45, 99.5];

let totalMarks = 0;
let average = 0;

for (let i = 0; i < subjectMarks.length; i++) {
  totalMarks = totalMarks + subjectMarks[i];
}

average = totalMarks / subjectMarks.length;

// console.log(typeof totalMarks);
// console.log(typeof average);

console.log("Your Total marks is - " + totalMarks.toFixed(2));
console.log("Your Average marks is - " + average.toFixed(2));
