import { useState, useEffect, useRef } from 'react';
import { useLoaderData, useNavigate, useNavigation } from 'react-router-dom';
import StartScreen from 'components/game/start/StartScreen';
import ImageZoomArea from 'components/game/image-area/ImageZoomArea';
import GameHUD from 'components/game/sidebar/GameHUD';
import WinScreen from 'components/game/win/WinScreen';
import { GameData } from '@/types/GameData';
import { useZoomPan } from '@/hooks/useZoomPan';
import { useCharacterData } from '@/hooks/useCharacterData';
import axiosInstance from '@/services/axiosInstance';
import { toast } from 'react-toastify';
import { showErrorToast } from '@/utils/showErrorToast';
import LoadingSpinner from 'components/common/LoadingSpinner';

const Game = () => {
  const game = useLoaderData() as GameData;
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const navigate = useNavigate();
  const navigation = useNavigation();
  const timerRef = useRef<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const {
    scale,
    offset,
    centerImage,
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  } = useZoomPan(containerRef, imgRef);

  const { charactersData, characterAreas, markCharacterFound } = useCharacterData(
    game.characters,
    scale,
    offset
  );

  useEffect(() => {
    if (started) {
      timerRef.current = window.setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
      }
    };
  }, [started]);

  const handleStart = () => {
    setStarted(true);
    setTime(0);
    setGameWon(false);
  };

  const handleWin = () => {
    setGameWon(true);
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
    }
  };

  const handleSubmitScore = async (name: string) => {
    try {
      await axiosInstance.post(`/leaderboards/${game.slug}/score`, {
        name,
        time,
      });
      toast.success('Time saved successfully');
      navigate('/leaderboards');
    } catch (error) {
      showErrorToast(error, 'Error saving time');
    }
  };

  if (navigation.state === 'loading') {
    return <LoadingSpinner message='Loading selected game, please wait...' />;
  }

  if (!started) {
    return <StartScreen onStart={handleStart} title={game.name} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <ImageZoomArea
        slug={game.slug}
        imageUrl={game.imageUrl}
        charactersData={charactersData}
        characterAreas={characterAreas}
        markCharacterFound={markCharacterFound}
        onAllFound={handleWin}
        containerRef={containerRef}
        imgRef={imgRef}
        offset={offset}
        scale={scale}
        zoomPanHandlers={{
          centerImage,
          handleWheel,
          handleMouseDown,
          handleMouseMove,
          handleMouseUp,
        }}
      />

      <GameHUD
        characters={charactersData}
        time={time}
        onCenterImage={centerImage}
        className="fixed top-1/2 right-5 transform -translate-y-1/2 w-72 z-50"
      />

      {gameWon && <WinScreen time={time} onSubmit={handleSubmitScore} />}
    </div>
  );
};

export default Game;
