import { Exam, Weight, Answer } from './exam.js'

const weight = new Weight([2, 2, 2, 2, 2])

const gabarito = new Answer('Professor', ['a', 'b', 'a', 'c', 'd'])

const exam = new Exam(weight, gabarito)

const aluno = new Answer('Aluno1', ['a', 'b', 'b', 'b', 'b'])

const nota = exam.grade(aluno)

console.log('Obtido:', nota)
console.log('Esperado:', 4)