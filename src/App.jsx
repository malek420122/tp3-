import Bienvenue from './components/Bienvenue';
import Compteur from './components/Compteur';
import Formulaire from './components/Formulaire';
import ListeCourses from './components/ListeCourses';
import TodoApp from './components/TodoApp';
import './App.css';

function App() {
    return (
        <div className="App">
            <h1 style={{ textAlign: 'center', color: '#333' }}>TP3 React - Concepts de Base</h1>

            <section>
                <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
                    Exercice 1 : Composant avec Props
                </h2>
                <Bienvenue nom="Malek" />
                <Bienvenue nom="salma" />
                <Bienvenue nom="Chirine" />
            </section>

            <section>
                <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
                    Exercice 2 : Gestion d'État avec useState
                </h2>
                <Compteur />
            </section>

            <section>
                <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
                    Exercice 3 : Gestion des Événements
                </h2>
                <Formulaire />
            </section>

            <section>
                <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
                    Exercice 4 : Liste Dynamique
                </h2>
                <ListeCourses />
            </section>

            <section>
                <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
                    Travail Pratique : Todo List
                </h2>
                <TodoApp />
            </section>
        </div>
    );
}

export default App;