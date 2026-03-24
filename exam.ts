export class Weight {
  weights: number[]

  constructor(weights: number[]) {
    this.weights = weights
  }
}

export class Answer {
  name: string
  answers: string[]

  constructor(name: string, answers: string[]) {
    this.name = name
    this.answers = answers
  }
}

export class Exam {
  private weight: Weight
  private answer: Answer 
  private answers: Answer[] = [] 

  constructor(weight: Weight, answer: Answer) {
    this.weight = weight
    this.answer = answer
  }

  add(answer: Answer): void {
    this.answers.push(answer)
  }

  grade(student: Answer): number {
    let soma = 0
    let total = 0

    for (let i = 0; i < this.answer.answers.length; i++) {
      const peso = this.weight.weights[i]
      const correta = this.answer.answers[i]
      const resposta = student.answers[i]

      if (peso === undefined) continue

      total += peso

      if (resposta === correta) {
        soma += peso
      }
    }

    if (total === 0) return 0

    return (soma / total) * 10
  }
}