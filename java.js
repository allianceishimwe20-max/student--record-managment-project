
let students= [
    {name:"jackson",marks:"70"},
    {name:"alliah",marks:"50"},
    {name:"ngoga",marks:"40"},
    {name:"gad",marks:"90"},
    {name:"iranzi",marks:"100"},
]

function addStudent(name,marks){
    students.push({name:name,marks:marks})

}
addStudent("aline","60");
console.log (students)



function removeStudent(name,marks){
    students.shift({name:name,marks:marks})
}
removeStudent("jackson","70");
console.log (students)



function displayStudents(students){
    for(i=0; i < students.length;i++){
        console.log(students[i].name,students[i].marks)
    }
        
}
displayStudents(students);


function searchStudent(name,marks){
    console.log( "search one student",students[1].name,students[1].marks)
}
searchStudent();


function calculateAverage() {

    let total = 0;

    for (let i = 0; i < students.length; i++) {

        total += students[i].marks;
    }

    let average = total / students.length;

    console.log("Average Marks:", average);
}
calculateAverage()