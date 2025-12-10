import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import styles from '../styles/Login.module.css';

export default function Login() {

    const navigate = useNavigate();
    
    // para saber se é Login ou Cadastro
    const [isRegistering, setIsRegistering] = useState(false);
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // useEffect(() => {
    //     // lógica para limpar o erro
    //     if (error) {
    //         const timer = setTimeout(() => {
    //             setError('');
    //         }, 3000);

    //         return () => clearTimeout(timer);
    //     }
    // }, [error]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // não recarrega  página
        setError('');

        try {
            if (isRegistering) {
                // cadastro
                await api.register(email, password, confirmPassword);
                // alert('Cadastro realizado! Faça login agora.');
                setIsRegistering(false); // voltar a tela de login e limpa os campos
                setEmail('');
                setPassword('');
                setConfirmPassword('');
            } else {
                // login
                const data = await api.login(email, password);
                
                // salva token
                localStorage.setItem('user_token', data.token);
                localStorage.setItem('user_id', data.user.id);
                
                navigate('/dashboard');
            }
        } catch (err: any) {
            // console.log('ERRO CADASTRO');
            setError(err.message);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>
                    {isRegistering ? 'Criar Conta' : 'Gerenciador de Senhas'}
                </h1>

                {error && <div className={styles.error}>{error}</div>}

                <form onSubmit={handleSubmit} noValidate>
                    <div className={styles.inputGroup}>
                        <label>Email</label>
                        <input 
                            type="email" 
                            required 
                            className={styles.input}
                            value={email}
                            onChange={e => {setEmail(e.target.value); setError('');}}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Senha</label>
                        <input 
                            type="password" 
                            required 
                            className={styles.input}
                            value={password}
                            onChange={e => {setPassword(e.target.value); setError('');}}
                        />
                    </div>

                    {isRegistering && (
                        <div className={styles.inputGroup}>
                            <label>Confirmar Senha</label>
                            <input 
                                type="password" 
                                required 
                                className={styles.input}
                                value={confirmPassword}
                                onChange={e => {setConfirmPassword(e.target.value), setError('')}}
                            />
                        </div>
                    )}

                    <button type="submit" className={styles.button}>
                        {isRegistering ? 'Cadastrar' : 'Entrar'}
                    </button>
                </form>

                <p className={styles.toggleText}>
                    {isRegistering ? 'Já tem conta? ' : 'Não tem conta? '}
                    <span 
                        className={styles.link} 
                        onClick={() => setIsRegistering(!isRegistering)}
                    >
                        {isRegistering ? 'Fazer Login' : 'Cadastre-se'}
                    </span>
                </p>
            </div>
        </div>
    );
}