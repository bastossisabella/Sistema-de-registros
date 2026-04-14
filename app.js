const fs = require('fs');
const path = require('path');
const caminhoArquivo = path.join(__dirname, 'registros', 'atendimentos.txt'); 

    fs.writeFileSync(caminhoArquivo, 
        
        `\nCliente: Daniela | Serviço: Atualização 
        \nCliente: Gabriela | Serviço: Backup 
        \nCliente: Hugo | Serviço: Rede
        \nCliente: Marcio | Serviço: Controle`); 

    const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
console.log('Histórico:'); 
console.log(conteudo); 
console.log('Arquivo salvo na pasta registros.');