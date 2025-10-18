import { useState } from 'react';

function ListeCourses() {
    const [articles, setArticles] = useState([]);
    const [nouvelArticle, setNouvelArticle] = useState('');

    const ajouterArticle = () => {
        if (nouvelArticle.trim() !== '') {
            setArticles([...articles, { id: Date.now(), nom: nouvelArticle }]);
            setNouvelArticle('');
        }
    };

    const supprimerArticle = (id) => {
        setArticles(articles.filter(article => article.id !== id));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            ajouterArticle();
        }
    };

    return (
        <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Liste de courses</h2>
            <div>
                <input
                    type="text"
                    value={nouvelArticle}
                    onChange={(e) => setNouvelArticle(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ajouter un article"
                    style={{ padding: '8px', marginRight: '10px', width: '200px' }}
                />
                <button onClick={ajouterArticle} style={{ padding: '8px 16px' }}>
                    Ajouter
                </button>
            </div>

            <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
                {articles.map(article => (
                    <li
                        key={article.id}
                        style={{
                            padding: '10px',
                            borderBottom: '1px solid #eee',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        <span>{article.nom}</span>
                        <button
                            onClick={() => supprimerArticle(article.id)}
                            style={{ padding: '5px 10px', backgroundColor: '#ff4444', color: 'white', border: 'none' }}
                        >
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>

            {articles.length === 0 && (
                <p style={{ color: '#666', fontStyle: 'italic' }}>Aucun article dans la liste</p>
            )}
        </div>
    );
}

export default ListeCourses;