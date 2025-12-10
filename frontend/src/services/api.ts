const API_URL = 'http://localhost:3031';

const getAuthHeaders = () => {
    const token = localStorage.getItem('user_token');
    return{
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
};

export const api = {
    login: async (email: string, password: string) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password}),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Erro no login');
        return data;
    },

    register: async (email: string, password: string, confirmPassword: string) => {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password, confirmPassword}),
        });

        const data = await response.json();
        if (!response.ok){
            const msg = Array.isArray(data.error) ? data.error[0] : data.error;
            throw new Error (msg || 'Erro no cadastro');
        }

        return data;
    },
    
    updateUser: async (userData: { email?: string, password?: string, confirmPassword?: string }) => {
        const response = await fetch(`${API_URL}/auth/update`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(userData),
        });
        const data = await response.json();
        if (!response.ok) {
            const msg = Array.isArray(data.error) ? data.error[0] : data.error;
            throw new Error(msg || 'Erro ao atualizar conta');
        }
        return data;
    },

    deleteUser: async () => {
        const response = await fetch(`${API_URL}/auth/delete`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error('Erro ao excluir conta');
        return true;
    },

    // ------------------------------------------------- CRUD DAS SENHAS SALVAS
    // CRUD DAS SENHAS SALVAS

    getPasswords: async () => {
        const response = await fetch(`${API_URL}/senhas`, {
            method: 'GET',
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error('Falha ao buscar as senhas');
        return response.json();
    },

    createPassword: async (passwordData: any) => {
        const response = await fetch(`${API_URL}/senhas`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(passwordData),
        });
        if (!response.ok) throw new Error('Erro ao criar uma senha');
        return response.json();
    },

    updatePassword: async (id: string, passwordData: any) => {
        const response = await fetch(`${API_URL}/senhas/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(passwordData),
        });
        if (!response.ok) throw new Error('Erro ao atualizar a senha');
        return response.json();
    },

    deletePassword: async(id: string) => {
        const response = await fetch(`${API_URL}/senhas/${id}`,{
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error('Erro ao excluir uma senha');
        return true;
    }
}