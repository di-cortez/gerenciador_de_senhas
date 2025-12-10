const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const yup = require('yup');

const {lerArquivo, escreverArquivo} = require('../utils/database');
const {authenticateToken, SECRET_KEY} = require('../middlewares/auth');

const registerSchema = yup.object().shape({
    email: yup.string().email('Email inválido').required('Email é obrigatório'),
    password: yup.string().min(4, 'Mínimo de 4 caracteres para senha').required('Senha é obrigatório'),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password'), null], 'Senhas devem ser iguais')
        .required('Confirmação obrigatório')
});

const loginSchema = yup.object().shape({
    email: yup.string().email().required(),
    password: yup.string().required()
});

const updateSchema = yup.object().shape({
    email: yup.string().email('Email inválido'),
    password: yup.string().min(4, 'Mínimo de 4 caracteres'),
    confirmPassword: yup.string().when('password', {
        is: (val) => val && val.length > 0,
        then: (schema) => schema.oneOf([yup.ref('password')], 'Confirmação incorreta').required(),
        otherwise: (schema) => schema.notRequired()
    })
})

router.post('/register', async (req, res) => {
    try {
        await registerSchema.validate(req.body, {abortEarly: false});

        const {email, password} = req.body;

        const usuarios = await lerArquivo('users');

        // lógica email único
        if (usuarios.find(u => u.email === email)){
            return res.status(400).json({error: 'Email já cadastrado'});
        }

        const hashedPass = await bcrypt.hash(password, 10);

        const novoUser = {
            id: crypto.randomUUID(),
            email,
            password: hashedPass
        };

        usuarios.push(novoUser);
        await escreverArquivo('users', usuarios);

        res.status(201).json({message: 'Novo usuário criado'});
    } catch (error) {
        //console.log('error');
        const msg = error.name == 'ValidationError' ? error.errors : 'Erro no servidor';
        res.status(400).json({error: msg});
    }
});

router.post('/login', async (req, res) => {
    try{
        await loginSchema.validate(req.body);
        const {email, password} = req.body;

        const usuarios = await lerArquivo('users');
        const user = usuarios.find(u => u.email === email);

        if (!user || !(await bcrypt.compare(password, user.password))){
            return res.status(400).json({error: 'Credenciais inválidas'});
        }

        const token = jwt.sign(
            {id: user.id, email: user.email},
            SECRET_KEY,
            {expiresIn: '1h'}
        );

        res.json({token, user: {id: user.id, email: user.emai}});
    } catch (error) {
        res.status(400).json({error: 'Erro no login'})
    }
});

router.put('/update', authenticateToken, async(req, res) => {
    try {
        await updateSchema.validate(req.body, {abortEarly: false});

        const {email, password} = req.body;
        const usuarios = await lerArquivo('users');

        const index = usuarios.findIndex(u => u.id === req.user.id);

        if (index === -1) return res.status(404).json({error: 'Usuários não cadastrado'});

        if (email){
            const emailUser = usuarios.find(u => u.email === email && u.id === req.user.id);
            if (emailUser) return res.status(400).json({error: 'Email já em uso.'});

            usuarios[index].email = email;
        }

        if (password){
            const hashedPassword = await bcrypt.hash(password, 10);
            usuarios[index].password = hashedPassword;
        }

        await escreverArquivo('users', usuarios);
        res.json({message: 'Dados atualizados'});
    } catch (error){
        const msg = error.name === 'ValidationError' ? error.errors : 'Erro ao atualizar';
        res.status(400).json({error: msg});
    }
});

router.delete('/delete', authenticateToken, async(req, res) => {
    try{
        const usuarios = await lerArquivo('users');

        const novosUsuarios = usuarios.filter(u => u.id !== req.user.id);

        if(usuarios.length === novosUsuarios.length){
            return res.status(404).json({error: 'Usuário não encontrado'});
        }

        // escreve o arquivo com os todos usuários menos o user deletado
        await escreverArquivo('users', novosUsuarios);

        const senhas = await lerArquivo('passwords');

        // encontra as senhas e apaga e reescreve o arquivo de senhas
        const senhasRestantes = senhas.filter(s => s.userId !== req.user.id);
        await escreverArquivo('passwords', senhasRestantes);

        res.status(200).json({message: 'Conta excluída'});
    } catch(error){
        res.status(500).json({error: 'Erro ao exluir a conta'});
    }
})

module.exports = router;