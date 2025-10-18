import { useState } from 'react';

function Formulaire() {
    const [nom, setNom] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nom.trim()) {
            alert(`Bonjour, ${nom} !`);
            setNom('');
        }
    };

    return (
        <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Formulaire de salutation</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Entrez votre nom"
                    style={{ padding: '8px', marginRight: '10px', width: '200px' }}
                />
                <button type="submit" style={{ padding: '8px 16px' }}>
                    Saluer
                </button>
            </form>
        </div>
    );
}

export default Formulaire;