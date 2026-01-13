import { useState } from 'react';
import { Home, LogIn, Settings, HelpCircle, BarChart3, Edit } from 'lucide-react';
import { GameButton } from './ui/game-button';
import { GameInput } from './ui/game-input';
import { GameIconButton } from './ui/game-icon-button';
import { GameCard } from './ui/game-card';
import p1Avatar from './image/player/p1.svg';

interface HomeScreenProps {
  onCreateRoom: (nickname: string) => void;
  onJoinRoom: (nickname: string, roomCode: string) => void;
}

export function HomeScreen({ onCreateRoom, onJoinRoom }: HomeScreenProps) {
  const [nickname, setNickname] = useState('');
  const [roomCode, setRoomCode] = useState('');

  const handleCreateRoom = () => {
    if (nickname.trim()) {
      onCreateRoom(nickname);
    }
  };

  const handleJoinRoom = () => {
    if (nickname.trim() && roomCode.trim()) {
      onJoinRoom(nickname, roomCode);
    }
  };

  return (
    <div className="min-h-screen bg-[#5FB3D1] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none select-none">
        <div className="absolute top-[5%] left-[5%] text-5xl">🏠</div>
        <div className="absolute top-[15%] right-[10%] text-4xl">💰</div>
        <div className="absolute top-[25%] left-[15%] text-4xl">🏡</div>
        <div className="absolute top-[35%] right-[5%] text-5xl">💼</div>
        <div className="absolute top-[45%] left-[8%] text-4xl">💵</div>
        <div className="absolute top-[55%] right-[15%] text-5xl">🏠</div>
        <div className="absolute top-[65%] left-[20%] text-4xl">💰</div>
        <div className="absolute top-[75%] right-[8%] text-4xl">🏘️</div>
        <div className="absolute top-[10%] left-[50%] text-4xl">🏢</div>
        <div className="absolute top-[85%] left-[10%] text-4xl">💼</div>
        <div className="absolute top-[20%] right-[40%] text-4xl">🏡</div>
        <div className="absolute top-[40%] left-[40%] text-4xl">💵</div>
        <div className="absolute top-[60%] right-[30%] text-5xl">🏠</div>
        <div className="absolute top-[30%] left-[60%] text-4xl">💰</div>
        <div className="absolute top-[70%] right-[50%] text-4xl">🏘️</div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[390px] relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block relative">
            {/* FOR SALE */}
            <div className="relative inline-block -rotate-2">
              <h1 
                className="text-6xl font-black tracking-wide m-0 leading-none"
                style={{
                  color: '#FF9F5A',
                  fontFamily: 'Impact, Arial Black, sans-serif',
                  textShadow: `
                    -2px -2px 0 #FFF,
                    2px -2px 0 #FFF,
                    -2px 2px 0 #FFF,
                    2px 2px 0 #FFF,
                    -3px -3px 0 #8B4513,
                    3px -3px 0 #8B4513,
                    -3px 3px 0 #8B4513,
                    3px 3px 0 #8B4513,
                    -3px 0 0 #8B4513,
                    3px 0 0 #8B4513,
                    0 -3px 0 #8B4513,
                    0 3px 0 #8B4513,
                    4px 4px 0 #654321
                  `
                }}
              >
                FOR SALE
              </h1>
            </div>
            {/* 모바일 */}
            <div className="relative -mt-1.5 -rotate-1">
              <h2 
                className="text-[42px] font-black m-0 leading-none"
                style={{
                  color: '#FFD952',
                  fontFamily: 'Impact, Arial Black, sans-serif',
                  textShadow: `
                    -2px -2px 0 #FFF,
                    2px -2px 0 #FFF,
                    -2px 2px 0 #FFF,
                    2px 2px 0 #FFF,
                    -2.5px -2.5px 0 #8B4513,
                    2.5px -2.5px 0 #8B4513,
                    -2.5px 2.5px 0 #8B4513,
                    2.5px 2.5px 0 #8B4513,
                    -2.5px 0 0 #8B4513,
                    2.5px 0 0 #8B4513,
                    0 -2.5px 0 #8B4513,
                    0 2.5px 0 #8B4513,
                    3px 3px 0 #654321
                  `
                }}
              >
                모바일
              </h2>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        <GameCard className="mb-6">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 bg-[#5FB3D1] rounded-full border-[5px] border-white flex items-center justify-center overflow-hidden shadow-md">
                <img 
                  src={p1Avatar} 
                  alt="Profile Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-black text-[#2a2a2a] text-base">나</span>
            </div>
            
            {/* Nickname Input */}
            <div className="flex-1">
              <GameInput
                type="text"
                placeholder="닉네임 입력"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={20}
                icon={<Edit className="w-5 h-5 text-white" />}
              />
            </div>
          </div>
        </GameCard>

        {/* Create Room Button */}
        <GameButton
          variant="success"
          className="w-full mb-6"
          onClick={handleCreateRoom}
          disabled={!nickname.trim()}
          icon={<Home className="w-9 h-9" />}
        >
          방 만들기
        </GameButton>

        {/* Join Room Section */}
        <GameCard padding="sm">
          <div className="flex gap-3">
            <GameInput
              type="text"
              placeholder="방 코드 4자리 입력"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              maxLength={6}
              className="flex-1"
            />
            <GameButton
              variant="info"
              size="md"
              onClick={handleJoinRoom}
              disabled={!nickname.trim() || !roomCode.trim()}
              icon={<LogIn className="w-5 h-5" />}
              className="min-w-[100px] whitespace-nowrap"
            >
              참가
            </GameButton>
          </div>
        </GameCard>

        {/* Bottom Icons */}
        <div className="flex justify-center gap-4 mt-10">
          <GameIconButton 
            icon={<Settings className="w-8 h-8 text-white" />}
          />
          <GameIconButton 
            icon={<HelpCircle className="w-8 h-8 text-white" />}
          />
          <GameIconButton 
            icon={<BarChart3 className="w-8 h-8 text-white" />}
          />
        </div>
      </div>
    </div>
  );
}
