require('dotenv').config();
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY;

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
        
    // o header vem como "Bearer <TOKEN>", então pegamos a segunda parte
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({error: 'Acesso negado. Token não fornecido'});
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({error: 'Token inválido'});
        }

        req.user = user;
        //console.log(user)
        next();
    })
}

module.exports = {authenticateToken, SECRET_KEY};