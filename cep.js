// scripts.js

const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");

// Função para buscar endereço pelo CEP
async function buscarCEP(cep) {
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!response.ok) throw new Error("Erro na requisição");
    const data = await response.json();

    console.log("Resposta ViaCEP:", data); // DEBUG

    if (data.erro) {
      alert("CEP não encontrado!");
      return;
    }

    // Preenche os campos do formulário com os dados retornados
    document.getElementById("logradouro").value = data.logradouro || "";
    document.getElementById("bairro").value = data.bairro || "";
    document.getElementById("cidade").value = data.localidade || "";
    document.getElementById("estado").value = data.uf || "";

    salvarDados(); // Salva no localStorage
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    alert("Não foi possível buscar o CEP.");
  }
}

// Função para salvar os dados no localStorage
function salvarDados() {
  const dados = {};
  inputs.forEach((input) => {
    dados[input.id] = input.value;
  });
  localStorage.setItem("formDados", JSON.stringify(dados));
}

// Função para restaurar os dados
function restaurarDados() {
  const dadosSalvos = localStorage.getItem("formDados");
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    for (let key in dados) {
      if (document.getElementById(key)) {
        document.getElementById(key).value = dados[key];
      }
    }
  }
}

// Evento para buscar o CEP ao sair do campo
document.getElementById("cep").addEventListener("blur", (e) => {
  const cep = e.target.value.replace(/\D/g, ""); // remove caracteres não numéricos
  if (cep.length === 8) {
    buscarCEP(cep);
  } else if (cep.length > 0) {
    alert("CEP inválido! Digite 8 números.");
  }
});

// Salvar sempre que o usuário digitar
inputs.forEach((input) => {
  input.addEventListener("input", salvarDados);
});

// Restaurar ao carregar
window.addEventListener("load", restaurarDados);
