import { useState, useEffect } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LobbyScreen } from './components/LobbyScreen';
import { GameContainer } from './components/GameContainer';
import { gameSocket } from '../lib/gameSocket';

type Screen = 'home' | 'lobby' | 'game';

interface Player {
  id: string;
  nickname: string;
  avatar: string;
  isReady: boolean;
  isHost: boolean;
  hasPassed?: boolean;
  isCurrentTurn?: boolean;
}

interface PropertyCard {
  id: number;
  value: number;
  name: string;
  icon: string;
  color: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [roomCode, setRoomCode] = useState('');
  const [currentPlayerId, setCurrentPlayerId] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameState, setGameState] = useState<any>(null);

  useEffect(() => {
    // Socket 연결
    gameSocket.connect();

    // 방 상태 업데이트 리스너
    const handleRoomState = (state: any) => {
      console.log('Room state updated:', state);
      setGameState(state);
      if (state.players) {
        setPlayers(state.players);
        
        // 현재 플레이어 ID 설정 (소켓 ID 기반)
        const socketId = gameSocket.getSocket()?.id;
        if (socketId) {
          setCurrentPlayerId(socketId);
        }
      }
      if (state.gameState === 'playing') {
        setCurrentScreen('game');
      }
    };

    // 방 파괴 이벤트 리스너
    const handleRoomDestroyed = (data: any) => {
      alert(data.message || '방이 파괴되었습니다.');
      setCurrentScreen('home');
      setRoomCode('');
      setPlayers([]);
      setCurrentPlayerId('');
    };

    gameSocket.onRoomState(handleRoomState);
    gameSocket.onRoomDestroyed(handleRoomDestroyed);

    return () => {
      gameSocket.offRoomState(handleRoomState);
      gameSocket.offRoomDestroyed(handleRoomDestroyed);
    };
  }, []);

  const handleCreateRoom = async (nickname: string) => {
    console.log('🔄 방 생성 시도:', { nickname });
    
    if (!gameSocket.isSocketConnected()) {
      console.log('❌ Socket 연결되지 않음');
      alert('서버에 연결되지 않았습니다. 잠시 후 다시 시도해주세요.');
      return;
    }
    
    try {
      const { roomId } = await gameSocket.createRoom(nickname);
      console.log('✅ 방 생성 성공:', roomId);
      setRoomCode(roomId);
      setCurrentScreen('lobby');
    } catch (error) {
      console.error('❌ 방 생성 오류:', error);
      alert('방 생성에 실패했습니다.');
    }
  };

  const handleJoinRoom = async (nickname: string, code: string) => {
    console.log('🔄 방 참가 시도:', { nickname, code });
    
    if (!gameSocket.isSocketConnected()) {
      console.log('❌ Socket 연결되지 않음');
      alert('서버에 연결되지 않았습니다. 잠시 후 다시 시도해주세요.');
      return;
    }
    
    try {
      console.log('✅ Socket 연결 됨');
      await gameSocket.joinRoom(code, nickname);
      console.log('✅ 방 참가 성공');
      setRoomCode(code);
      setCurrentScreen('lobby');
    } catch (error) {
      console.error('❌ 방 참가 오류:', error);
      alert('방 참가에 실패했습니다. 방 코드를 확인해주세요.');
    }
  };

  const handleReady = () => {
    const currentPlayer = players.find(p => p.id === currentPlayerId);
    const newReadyState = !currentPlayer?.isReady;
    gameSocket.setPlayerReady(newReadyState);
  };

  const handleStartGame = () => {
    gameSocket.startGame();
  };

  const handleBid = (amount: number) => {
    gameSocket.placeBid(amount);
  };

  const handlePass = () => {
    gameSocket.passTurn();
  };

  const handlePlayCard = (cardId: number) => {
    gameSocket.playCard(cardId);
  };

  const handleLeaveRoom = () => {
    gameSocket.leaveRoom();
    setCurrentScreen('home');
    setRoomCode('');
    setPlayers([]);
    setCurrentPlayerId('');
  };

  return (
    <div className="size-full">
      {currentScreen === 'home' && (
        <HomeScreen 
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
        />
      )}
      
      {currentScreen === 'lobby' && (
        <LobbyScreen 
          roomCode={roomCode}
          players={players}
          currentPlayerId={currentPlayerId}
          onReady={handleReady}
          onStartGame={handleStartGame}
          onLeaveRoom={handleLeaveRoom}
        />
      )}
      
      {currentScreen === 'game' && gameState && (
        <GameContainer
          gameState={gameState}
          currentPlayerId={currentPlayerId}
          onBid={handleBid}
          onPass={handlePass}
          onPlayCard={handlePlayCard}
        />
      )}
    </div>
  );
}
