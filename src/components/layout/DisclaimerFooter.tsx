import React from 'react';

/**
 * Legal disclaimer shown on every page.
 *
 * This project is an unofficial, non-commercial fan tool. The notice must stay
 * visible wherever the app is published — it is what keeps the project in the
 * tolerated "fan project" category rather than an unlicensed use of the IP.
 */
export const DisclaimerFooter: React.FC = () => {
  return (
    <footer className="border-t border-surface-850/40 bg-surface-950/60 px-4 py-3">
      <p className="text-center text-[10px] leading-relaxed text-surface-500">
        <span className="font-semibold text-surface-400">Unofficial fan project.</span>{' '}
        Not affiliated with, endorsed by, or sponsored by Nintendo, Creatures Inc., GAME FREAK
        inc., or The Pokémon Company. Pokémon and Pokémon Champions are trademarks of their
        respective owners. Data sourced from{' '}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-surface-400 underline decoration-surface-700 underline-offset-2 hover:text-surface-200"
        >
          PokéAPI
        </a>
        . Free and non-commercial.
      </p>
    </footer>
  );
};
