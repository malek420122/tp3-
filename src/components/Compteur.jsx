import { useState } from 'react';

function Compteur() {
    const [compteur, setCompteur] = useState(0);

    const incrementer = () => {
        setCompteur(compteur + 1);
    };

    const decrementer = () => {
        setCompteur(compteur - 1);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.titre}>Exercice 2 : Compteur avec useState</h2>

            <div style={styles.compteurDisplay}>
                <span style={styles.valeur}>{compteur}</span>
            </div>

            <div style={styles.boutonsGroupe}>
                <button
                    onClick={decrementer}
                    style={styles.boutonDanger}
                >
                    -1
                </button>

                <button
                    onClick={incrementer}
                    style={styles.boutonSuccess}
                >
                    +1
                </button>
            </div>
        </div>
    );
}

// Styles simples
const styles = {
    container: {
        margin: '20px',
        padding: '25px',
        border: '2px solid #3498db',
        borderRadius: '12px',
        backgroundColor: '#f8f9fa',
        maxWidth: '500px'
    },
    titre: {
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: '20px',
    },
    compteurDisplay: {
        textAlign: 'center',
        margin: '20px 0',
        padding: '20px',
        backgroundColor: '#ecf0f1',
        borderRadius: '8px',
    },
    valeur: {
        fontSize: '3rem',
        fontWeight: 'bold',
        color: '#2c3e50',
        display: 'block'
    },
    boutonsGroupe: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        margin: '15px 0',
    },
    boutonSuccess: {
        padding: '10px 15px',
        fontSize: '16px',
        backgroundColor: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    },
    boutonDanger: {
        padding: '10px 15px',
        fontSize: '16px',
        backgroundColor: '#e74c3c',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    }
};

export default Compteur;