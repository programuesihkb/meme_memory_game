import React, { useEffect, useRef, useState } from 'react';
import MemoryCard from './MemoryCard';
import getMemes from '../services/getMemes';

const MemoryBoard = ({ category, setScore, setHighScore, score }: { category: string; setScore: React.Dispatch<React.SetStateAction<number>>; setHighScore: React.Dispatch<React.SetStateAction<number>>; score: number }) => {

  const [memes, setMemes] = useState<({ id: string; url: string; title: string } | null)[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  const memeShuffle = (array: ({ id: string; url: string; title: string } | null)[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const clickedMemes = useRef(new Set<string>());

  const handleCardClick = (id: string) => {
    if (!clickedMemes.current.has(id)) {
      clickedMemes.current.add(id);
      setScore((prevScore) => {
        const newScore = prevScore + 1;
        setHighScore((prevHighScore) => Math.max(prevHighScore, newScore));
        return newScore;
      });
      setMemes((prev) => memeShuffle(prev));
    } else {
      setFetchTrigger((prev) => prev + 1);
      setHighScore((prevHighScore) => Math.max(prevHighScore, score));
      setScore(0);
    }
  };



  useEffect(() => {
    const controller = new AbortController();
    clickedMemes.current.clear();

    async function fetchMemes() {
      setLoading(true);
      try {
        const fetchedMemes = await getMemes(controller.signal, category);
        setMemes(memeShuffle(fetchedMemes));
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Error fetching memes:', error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMemes();
    return () => controller.abort();
  }, [category, fetchTrigger]);

  return (
    <div className="memory-board">
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner" />
        </div>
      ) : (
        memes.map((meme) =>
          meme ? (
            <MemoryCard key={meme.id} url={meme.url} title={meme.title} onClick={() => handleCardClick(meme.id)} />
          ) : null
        )
      )}
    </div>
  );
};

export default MemoryBoard;
   