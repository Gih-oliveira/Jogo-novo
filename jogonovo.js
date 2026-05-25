// 1. O "Banco de Dados" (JSON simulando as tabelas com os dados do PDF)
const database = {
    funcionarios: [
        { 
            matricula: "FNC-001", 
            nome: "Ana Clara Moreira", 
            cargo: "CEO", 
            saida: "18:00", 
            horas_extras: "0h",
            nivel_acesso: "Nível 5 (Irrestrito)"
        },
        { 
            matricula: "FNC-002", 
            nome: "Samira Fogueira", 
            cargo: "Diretora Financeira", 
            saida: "19:30", 
            horas_extras: "12h",
            nivel_acesso: "Nível 4 (Financeiro)"
        },
        { 
            matricula: "FNC-003", 
            nome: "Fábio Amaral (Sr. F.A.)", 
            cargo: "Diretor Administrativo", 
            saida: "23:15", // Pista: Horário suspeito
            horas_extras: "45h",
            nivel_acesso: "Nível 4 (Admin/Contratos)"
        },
        { 
            matricula: "FNC-015", 
            nome: "Arnaldo Gonçalves", 
            cargo: "Programador", 
            saida: "23:00", // Pista de subordinação
            horas_extras: "38h",
            nivel_acesso: "Nível 2 (Dev/Rede)"
        },
        { 
            matricula: "FNC-022", 
            nome: "Narley Farques", 
            cargo: "Analista de Cibersegurança", 
            saida: "18:00", 
            horas_extras: "2h",
            nivel_acesso: "Nível 4 (TI/Servidores)"
        },
        { 
            matricula: "FNC-031", 
            nome: "Ewerson Porto", 
            cargo: "Recepcionista", 
            saida: "23:30", // Pista: Ele viu alguém ficar depois do horário
            horas_extras: "15h",
            nivel_acesso: "Nível 1 (Portaria)"
        },
        { 
            matricula: "FNC-032", 
            nome: "Thatiana Leão", 
            cargo: "Segurança Noturno", 
            saida: "06:00 (Manhã)", 
            horas_extras: "0h",
            nivel_acesso: "Nível 2 (Câmeras)"
        }
    ]
};

// Mapeamento de nomes amigáveis para as colunas do Banco
const labelsColunas = {
    matricula: "Matrícula (PK)",
    nome: "Nome do Trabalhador",
    cargo: "Cargo Ocupado",
    saida: "Horário de Saída",
    horas_extras: "Horas Extras Mês",
    nivel_acesso: "Nível de Acesso"
};

// 2. Elementos da Interface
const selectColuna = document.getElementById('select-coluna');
const btnExecutar = document.getElementById('btn-executar');
const tableHeadRow = document.getElementById('table-head-row');
const tableBody = document.getElementById('table-body');

// 3. Função para renderizar a tabela com base na "Query"
function executarConsulta() {
    const colunaSelecionada = selectColuna.value;
    const dados = database.funcionarios; 

    // Limpar tabela atual
    tableHeadRow.innerHTML = '';
    tableBody.innerHTML = '';

    // LÓGICA CHAVE: As colunas padrões que sempre aparecem (Apenas 3)
    let colunasParaMostrar = ['matricula', 'nome', 'cargo']; 
    
    // Adiciona a coluna extra escolhida no "Puxar", se houver
    if (colunaSelecionada === '*') {
        colunasParaMostrar = ['matricula', 'nome', 'cargo', 'saida', 'horas_extras', 'nivel_acesso'];
    } else if (colunaSelecionada !== '') {
        colunasParaMostrar.push(colunaSelecionada);
    }

    // Gerar HTML do Cabeçalho (<th>)
    colunasParaMostrar.forEach(coluna => {
        const th = document.createElement('th');
        th.textContent = labelsColunas[coluna];
        tableHeadRow.appendChild(th);
    });

    // Gerar HTML das Linhas (<tr> e <td>)
    dados.forEach(registro => {
        const tr = document.createElement('tr');
        
        colunasParaMostrar.forEach(coluna => {
            const td = document.createElement('td');
            
            // Formatando a Matrícula como um link de sistema clicável
            if (coluna === 'matricula') {
                td.innerHTML = `<span class="link-fk" onclick="alert('Acessando ficha de ${registro.nome}...')">${registro[coluna]}</span>`;
            } 
            else {
                td.textContent = registro[coluna];
            }
            tr.appendChild(td);
        });
        
        tableBody.appendChild(tr);
    });
}

// 4. Adicionar evento de clique no botão
btnExecutar.addEventListener('click', executarConsulta);

// 5. Executar a consulta padrão (só 3 colunas) assim que a página carregar
window.onload = executarConsulta;