import { useState, useEffect } from 'react';

const RickAndMortyCard = ({ character }) => {
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    if (character.episode && character.episode.length > 0) {
      const ids = character.episode.map(url => url.split('/').pop()).join(',');
      fetch(`https://rickandmortyapi.com/api/episode/${ids}`)
        .then(res => res.json())
        .then(data => {
          setEpisodes(Array.isArray(data) ? data : [data]);
        })
        .catch(err => console.error('Error fetching episodes', err));
    }
  }, [character.episode]);

  return (
    <article
      tabIndex={0}
      className="group max-w-md mx-auto w-full bg-white/10 p-4 rounded-2xl border border-white/40 bg-white/65"
    >
      <div className="flex h-72 items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_20%_20%,rgba(100,200,255,0.95),rgba(150,220,255,0.78)_75%)]">
        <img
          className="h-full w-full rounded-2xl object-contain transition-all duration-300"
          src={character.image}
          alt={character.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              "https://via.placeholder.com/420x420?text=Imagen+no+disponible";
          }}
        />
      </div>
      <div className="space-y-3 p-4 text-left">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-semibold leading-tight text-gray-900">
            {character.name}
          </h2>
          <span className="rounded-full bg-green-100/80 px-3 py-1 text-xs font-semibold text-green-800 backdrop-blur-sm transition-all duration-300 hover:bg-green-200/90">
            {character.status}
          </span>
        </div>
        <div className="grid gap-2 text-sm text-slate-600">
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Species:</span>{" "}
            {character.species}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Gender:</span>{" "}
            {character.gender}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Origin:</span>{" "}
            {character.origin?.name || "Unknown"}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Location:</span>{" "}
            {character.location?.name || "Unknown"}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Type:</span>{" "}
            {character.type || "No se encontro tipo"}
          </p>
        </div>
        {episodes.length > 0 && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-900">Episodes:</h3>
            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
              {episodes.map(ep => (
                <li key={ep.id}>
                  <strong>{ep.name}</strong> - {ep.air_date} - {ep.episode}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};

export default RickAndMortyCard;