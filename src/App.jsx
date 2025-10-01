import React, { useState } from 'react';

const App = () => {
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(false);

  const pokemons = [
    {
      id: 1,
      name: "Pikachu",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
      type: "Electric"
    },
    {
      id: 2,
      name: "Charizard",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
      type: "Fire/Flying"
    },
    {
      id: 3,
      name: "Blastoise",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
      type: "Water"
    },
    {
      id: 4,
      name: "Venusaur",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
      type: "Grass/Poison"
    },
    {
      id: 5,
      name: "Mewtwo",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
      type: "Psychic"
    },
    {
      id: 6,
      name: "Gyarados",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png",
      type: "Water/Flying"
    },
    {
      id: 7,
      name: "Gengar",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
      type: "Ghost/Poison"
    },
    {
      id: 8,
      name: "Dragonite",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
      type: "Dragon/Flying"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      padding: '3rem 1rem',
    }}>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'white',
        marginBottom: '3rem',
        textShadow: '2px 2px 10px rgba(0,0,0,0.5)',
      }}>
        Pokémon
      </h1>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '2rem',
        padding: '0 1rem',
      }}>
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            onClick={() => setSelectedPokemon(pokemon)}
            onMouseEnter={() => setHoveredCard(pokemon.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: 'linear-gradient(180deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)',
              borderRadius: '1.5rem',
              padding: '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: hoveredCard === pokemon.id 
                ? '0 20px 50px rgba(139, 92, 246, 0.5)' 
                : '0 10px 30px rgba(0,0,0,0.3)',
              transform: hoveredCard === pokemon.id 
                ? 'translateY(-10px) scale(1.03)' 
                : 'translateY(0) scale(1)',
            }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #c4b5fd 0%, #a78bfa 50%, #8b5cf6 100%)',
              borderRadius: '1rem',
              padding: '1.5rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '200px',
            }}>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                style={{
                  width: '100%',
                  maxWidth: '160px',
                  height: '160px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
                }}
              />
            </div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: 'white',
              textAlign: 'center',
              textShadow: '1px 1px 3px rgba(0,0,0,0.3)',
              margin: 0,
            }}>
              {pokemon.name}
            </h2>
          </div>
        ))}
      </div>

      {selectedPokemon && (
        <div 
          onClick={() => setSelectedPokemon(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000,
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1f2937',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              maxWidth: '550px',
              width: '100%',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
            }}
          >
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: 'bold',
              color: '#10b981',
              marginBottom: '1.5rem',
            }}>
              JSON del personaje
            </h2>
            
            <pre style={{
              background: '#000000',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              color: '#10b981',
              fontFamily: "'Courier New', 'Consolas', monospace",
              fontSize: '0.95rem',
              overflowX: 'auto',
              marginBottom: '1.5rem',
              whiteSpace: 'pre',
              lineHeight: '1.6',
              border: '1px solid #374151',
            }}>
{`{
  "id": ${selectedPokemon.id},
  "name": "${selectedPokemon.name}",
  "image": "${selectedPokemon.image}",
  "type": "${selectedPokemon.type}"
}`}
            </pre>

            <button
              onClick={() => setSelectedPokemon(null)}
              onMouseEnter={() => setHoveredButton(true)}
              onMouseLeave={() => setHoveredButton(false)}
              style={{
                width: '100%',
                background: hoveredButton ? '#b91c1c' : '#dc2626',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 1.5rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.1rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 10px rgba(220, 38, 38, 0.3)',
                transform: hoveredButton ? 'translateY(-2px)' : 'translateY(0)',
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;