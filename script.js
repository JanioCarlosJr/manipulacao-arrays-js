const filaAtendimento = ["Mariana", "Felipe", "Larissa"]

console.log("1.1")

console.log("Adicionado Rodrigo na lista")
filaAtendimento.push("Rodrigo")

console.log(`Fila atual: ${filaAtendimento}`)

console.log(`Atendido o primeiro cliente da lista. ${filaAtendimento[0]}`)
filaAtendimento.shift()

console.log(`Restam na fila: ${filaAtendimento}`)


const tarefas = ["Lara louça", "Estudar JS"]
console.log("1.2")

console.log("Adicionado 'Responder e-maisl urgentes' na lista.")
tarefas.unshift("Responder e-mails urgentes")

console.log("Removido o ultimo item da lista.")
tarefas.pop()

console.log(`Total de tarefas restantes é de ${tarefas.length}`)


const listaVip = ["Ana", "Paulo", "João", "Lucas"]
console.log("1.3")

console.log(`A lista inclui Beatriz: ${listaVip.includes("Beatriz")}`)
console.log(`A lista inclui Lucas: ${listaVip.includes("Lucas")}`)
