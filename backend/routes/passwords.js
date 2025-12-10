const express = require('express');
const router = express.Router();
const crypto = require('crypto');

const {lerArquivo, escreverArquivo} = require('../utils/database');
const {authenticateToken} = require('../middlewares/auth');

// proteção em todas rotas do arquivo
router.use(authenticateToken);

// ler senhas
router.get('/', async (req, res) => {
    const senhas = await lerArquivo('passwords');

    const minhasSenhas = senhas.filter(s => s.userId === req.user.id);
    res.json(minhasSenhas);
});


//criar senha
router.post('/', async (req, res) => {
    const{serviceName, username, password, url} = req.body;

    if(!serviceName || !username || !password){
        return res.status(400).json({error: 'Dados incompletos'});
    }

    const senhas = await lerArquivo('passwords');
    const novaSenha = {
        id: crypto.randomUUID(),
        userId: req.user.id,
        serviceName,
        username,
        password,
        url
    };

    senhas.push(novaSenha);
    await escreverArquivo('passwords', senhas);
    res.status(201).json(novaSenha);
});

// alterar senha
router.put('/:id', async(req, res) => {
    try {
        const {id} = req.params;
        const {serviceName, username, password, url} = req.body;
        
        const senhas = await lerArquivo('passwords');

        const index = senhas.findIndex(item => item.id === id);

        if (index === -1){
            return res.status(404).json({error: 'Senha não encontrada'})
        }

        // cria objeto cópia e sobreescreve os outros valores passados
        senhas[index] = {
            ...senhas[index],
            serviceName,
            username,
            password,
            url
        };

        await escreverArquivo('passwords', senhas);
        res.json(senhas[index]);
    } catch (error) {
        res.status(500).json({error: 'Erro ao atualizar a senha'});
    }
});

// deletar senha
router.delete('/:id', async(req, res) => {
    const {id} = req.params;
    const senhas = await lerArquivo('passwords');

    const novasSenhas = senhas.filter(s => !(s.id === id && s.userId === req.user.id));

    if (senhas.length === novasSenhas.length){
        return res.status(404).json({error: 'Senha encontrada'});
    }

    await escreverArquivo('passwords', novasSenhas);
    res.status(204).send();
});

module.exports = router;