import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

type Statut = 'connexion' | 'en ligne' | 'inaccessible'

export default function App() {
  const [statut, setStatut] = useState<Statut>('connexion')

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((reponse) => setStatut(reponse.ok ? 'en ligne' : 'inaccessible'))
      .catch(() => setStatut('inaccessible'))
  }, [])

  return (
    <main>
      <h1>Clinique Physio Mont-Royal</h1>
      <p role="status">Serveur : {statut}</p>
    </main>
  )
}