const clientes = [
  { id: 101, nome: "Empresa Alpha", plano: "Básico" },
  { id: 102, nome: "Tech Solutions", plano: "Enterprise" },
  { id: 103, nome: "Comércio Silva", plano: "Pro" },
  { id: 104, nome: "Inova Web", plano: "Enterprise" }
];

// 1. Variável com o ID desejado
let idBuscado = 103;

// 2. Busca o primeiro objeto que atende à condição (ou retorna undefined)
const clienteEncontrado = clientes.find((cliente) => cliente.id === idBuscado);

// 3. Verificação com if / else
if (clienteEncontrado) {
  console.log(`Cliente localizado: ${clienteEncontrado.nome} - Plano: ${clienteEncontrado.plano}`);
} else {
  console.log("Cliente não encontrado no sistema.");
}

// 4. Teste extra: alterando idBuscado para 999
idBuscado = 999;
const segundoTeste = clientes.find((cliente) => cliente.id === idBuscado);

if (segundoTeste) {
  console.log(`Cliente localizado: ${segundoTeste.nome} - Plano: ${segundoTeste.plano}`);
} else {
  console.log("Cliente não encontrado no sistema.");
}
