const fs = require('fs').promises;
const path = require('path');

const BD_PATHS = {
    users: path.join(__dirname, '..', 'db', 'users-db.json'),
    passwords: path.join(__dirname, '..', 'db', 'passwords-db.json')
};

async function inicializarBanco(caminho){
    try{
        await fs.access(caminho);
    } catch (error) {
        await fs.mkdir(path.dirname(caminho), {recursive: true});

        await fs.writeFile(caminho, []);
    }
}

async function lerArquivo(tipo){
    try{
        const caminho = BD_PATHS[tipo];
        if (!caminho) throw new Error('Tipo de banco de dados inválido');

        const data = await fs.readFile(caminho, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return []; //array vazio se der erro ou o arquivo não existir
    }
}

async function escreverArquivo(tipo, dados) {
    const caminho = BD_PATHS[tipo];
    if (!caminho) throw new Error('Tipo de banco de dados inválido');

    try {
        await fs.writeFile(caminho, JSON.stringify(dados, null, 2));
    } catch (error) {
        if (error.code === 'ENOENT') {
            await inicializarBanco(caminho);
            await fs.writeFile(caminho, JSON.stringify(dados, null, 2));
        } else {
            throw error;
        }
    }
}
module.exports = {lerArquivo, escreverArquivo};