import React from 'react';
import { ThumbsUp } from 'lucide-react';
import './CardSugerencia.css';

const CardSugerencia = ({ texto, votos, onVotar, votado, estado }) => {
  const esVotable = estado === 'En votación';

  return (
    <div className="card-sugerencia">
      <p>{texto}</p>
      <div
        className={`card-votos ${votado ? 'votado' : ''} ${!esVotable ? 'no-votable' : ''}`}
        onClick={esVotable ? onVotar : undefined}
        title={!esVotable ? 'Esta sugerencia ya no puede votarse' : 'Votar esta sugerencia'}
      >
        <ThumbsUp size={18} />
        <span>{votos}</span>
      </div>
    </div>
  );
};

export default CardSugerencia;
