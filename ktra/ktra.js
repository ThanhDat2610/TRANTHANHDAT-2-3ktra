let students = [
  { id: 1, name: "Nguyen Van A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Tran Thi B", score: 4.2, gender: "Nu" },
  { id: 3, name: "Le Van C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Pham Thi D", score: 5.5, gender: "Nu" },
  { id: 5, name: "Hoang Van E", score: 4.8, gender: "Nam" },
];

const femaleStudents = students.filter((student) => {
  return student.gender === "Nu";
});

console.log(femaleStudents);

femaleStudents.sort();

console.log(femaleStudents);

const studentsTest = students.filter((student) => {
  return student.score >= 5.0;
});
console.log(studentsTest);

const studentList = studentsTest.map((student) => {
  return student.name;
});
console.log(studentList);

const maleStudents = students.filter((student) => {
  return student.gender === "Nam";
});

const maleStudentsScore = maleStudents.map((student) => {
  return student.score;
});
const maleStudentsScores = maleStudentsScore.reduce(
  (previousValue, currentValue) => {
    return previousValue + currentValue;
  },
);

let diemTrungBinhNam = maleStudentsScores / maleStudentsScore.length;
console.log(diemTrungBinhNam);
