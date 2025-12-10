import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import styles from '../styles/Dashboard.module.css';
import WeatherWidget from '../components/WeatherWidget';

interface PasswordItem {
    id: string;
    serviceName: string;
    username: string;
    password: string;
    url?: string;
}

export default function Dashboard() {
    const navigate = useNavigate();
    const [passwords, setPasswords] = useState<PasswordItem[]>([]);
    
    // estado do formulário
    const [editingId, setEditingId] = useState<string | null>(null); // ou string (o que vai ser editado) ou null
    const [form, setForm] = useState({
        serviceName: '',
        username: '',
        password: '',
        url: ''
    });

    // controla tela de edição de conta
    const [showAccountModal, setShowAccountModal] = useState(false);
    const [accountForm, setAccountForm] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });

    // carregar dados ao entrar na conta
    useEffect(() => {
        loadPasswords();
    }, []);

    const loadPasswords = async () => {
        try {
            const data = await api.getPasswords();
            setPasswords(data);
        } catch (error) {
            // token inválido
            // alert('Sessão expirada');
            handleLogout();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user_token');
        localStorage.removeItem('user_id');
        navigate('/login');
    };

    // alterar dados da conta
    const handleUpdateAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.updateUser(accountForm);
            // alert('Conta atualizada com sucesso!');

            // volta para a tela principal
            setShowAccountModal(false);
            setAccountForm({ email: '', password: '', confirmPassword: '' });
        } catch (error: any) {
            alert(`Erro ao atualizar: ${error.message}`);
        }
    };

    // excluir conta, com conform
    const handleDeleteAccount = async () => {
        const confirmacao = window.confirm(
            "TEM CERTEZA? TODAS as suas senhas serão excluídas permanentemente."
        );
        
        if (confirmacao) {
            try {
                await api.deleteUser();
                // alert('Conta excluída com sucesso.');
                handleLogout(); // Limpa token e vai pro login
            } catch (error: any) {
                alert(`Erro ao excluir conta: ${error.message}`);
            }
        }
    };


    // inputs do formulário
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        // cria objeto igual e sobreescreve o valor passado
    };

    // criar ou editar
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                // modo edicao de senha
                await api.updatePassword(editingId, form);
                // alert('senha atualizada!');
            } else {
                // modo padrao
                await api.createPassword(form);
                // alert('senha criada!');
            }
            
            // form e recarrega lista
            setForm({ serviceName: '', username: '', password: '', url: '' });
            setEditingId(null);
            loadPasswords();
        } catch (error) {
            alert('Erro ao salvar.');
        }
    };

    // formulário edição de senhas
    const handleEdit = (item: PasswordItem) => {
        setEditingId(item.id);
        // console.log(item.id);
        setForm({
            serviceName: item.serviceName,
            username: item.username,
            password: item.password,
            url: item.url || ''
        });
    };

    // excluir senha
    const handleDelete = async (id: string) => {
        await api.deletePassword(id);
        loadPasswords();
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h2>Gerenciador de Senhas</h2>
                <div className={styles.headerActions}>
                    <button 
                        onClick={() => setShowAccountModal(true)} 
                        className={`${styles.actionBtn} ${styles.editAccountBtn}`}
                    >
                        Alterar conta
                    </button>
                    <button 
                        onClick={handleDeleteAccount} 
                        className={`${styles.actionBtn} ${styles.deleteAccountBtn}`}
                    >
                        Excluir conta
                    </button>
                    <button 
                        onClick={handleLogout} 
                        className={`${styles.actionBtn} ${styles.logoutBtn}`}
                    >
                        Sair
                    </button>
                </div>
            </header>

            <div className={styles.criaSenha}>
 
                {/* formulário de criação/edição */}
                <div className={styles.formCard}>
                    <h3>{editingId ? 'Editar senha' : 'Nova senha'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGrid}>
                            <input 
                                name="serviceName" placeholder="Site" 
                                value={form.serviceName} onChange={handleChange} required className={styles.input}
                            />
                            <input 
                                name="username" placeholder="Email" 
                                value={form.username} onChange={handleChange} required className={styles.input}
                            />
                            <input 
                                name="password" placeholder="Senha" 
                                value={form.password} onChange={handleChange} required className={styles.input}
                            />
                            <input 
                                name="url" placeholder="Observação" 
                                value={form.url} onChange={handleChange} className={styles.input}
                            />
                        </div>
                        <div className={styles.editPass}>
                            <button type="submit" className={styles.saveBtn}>
                                {editingId ? 'Atualizar' : 'Salvar Senha'}
                            </button>
                            {editingId && (
                                <button 
                                    type="button"
                                    className={styles.cancelaEdicao}
                                    onClick={() => { setEditingId(null); setForm({ serviceName: '', username: '', password: '', url: '' }) }}
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div>
                    <WeatherWidget />
                </div>
            </div>

            {/* lista de senhas */}
            <div className={styles.listContainer}>
                {passwords.length === 0 ? <p className={styles.listaSenhas}>Nenhuma senha salva.</p> : passwords.map(item => (
                    <div key={item.id} className={styles.passwordItem}>
                        <div className={styles.itemDetails}>
                            <h3>{item.serviceName}</h3>
                            <p>{item.username}</p>
                            <p><strong>{item.password}</strong></p>
                        </div>
                        <div className={styles.itemActions}>
                            <button onClick={() => handleEdit(item)} className={styles.editBtn}>Editar</button>
                            <button onClick={() => handleDelete(item.id)} className={styles.deleteBtn}>Excluir</button>
                        </div>
                    </div>
                ))}
            </div>

            {showAccountModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContent}>
                        <h3>Editar conta</h3>
                        <h4>Preencha apenas o que deseja alterar.</h4>
                        
                        <form onSubmit={handleUpdateAccount}>
                            <label>Novo email</label>
                            <input 
                                type="email" 
                                className={styles.input}
                                value={accountForm.email}
                                onChange={e => setAccountForm({...accountForm, email: e.target.value})}
                                placeholder="Deixe vazio para manter"
                            />

                            <label>Nova senha</label>
                            <input 
                                type="password" 
                                className={styles.input}
                                value={accountForm.password}
                                onChange={e => setAccountForm({...accountForm, password: e.target.value})}
                                placeholder="Deixe vazio para manter"
                            />

                            <label>Confirmar</label>
                            <input 
                                type="password" 
                                className={styles.input}
                                value={accountForm.confirmPassword}
                                onChange={e => setAccountForm({...accountForm, confirmPassword: e.target.value})}
                                placeholder="Senha atual"
                            />

                            <div className={styles.modalButtons}>
                                <button type="button" onClick={() => setShowAccountModal(false)} className={styles.cancelBtn}>
                                    Cancelar
                                </button>
                                <button type="submit" className={styles.confirmBtn}>
                                    Salvar Alterações
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}