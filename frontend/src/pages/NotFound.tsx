import { Link } from 'react-router-dom';
import styles from '../styles/NotFound.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <p>TÁ PENSANDO QUE VAI AONDE?</p>

            <img 
                src="https://pbs.twimg.com/media/Bs0gX4ICYAEAWin.png" 
                alt="earthshaker_fissure"
                className={styles.memeImage}
            />

            <Link to="/login" className={styles.telaLogin}>
                Voltar para o Login
            </Link>
        </div>
    );
}