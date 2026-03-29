let students = [
    { id: 1, name: "Ana", email: "ana@mail.com", career: "Sistemas", phone: "999111222", grade: 18, status: "activo" },
    { id: 2, name: "Luis", email: "luis@mail.com", career: "Industrial", phone: "999333444", grade: 14, status: "inactivo" },
    { id: 3, name: "Pedro", email: "pedro@mail.com", career: "Software", phone: "999555666", grade: 16, status: "activo" }
];

const getAll = () => students;
const getById = (id) => students.find(s => s.id === id);

function create(student) {
    student.id = students.length + 1;
    students.push(student);
    return student;
}

function update(id, data) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...data };
        return students[index];
    }
    return null;
}

const remove = (id) => {
    const index = students.findIndex(s => s.id === id);
    return index !== -1 ? students.splice(index, 1)[0] : null;
};

const listByStatus = (status) => students.filter(s => s.status === status);
const listByGrade = (grade) => students.filter(s => s.grade >= grade);

module.exports = { getAll, getById, create, update, remove, listByStatus, listByGrade };