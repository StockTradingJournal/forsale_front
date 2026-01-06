import { useEffect, useState, useRef } from 'react';
import { Menu, Settings, Crown, CheckCircle2, Users, Share2, Send } from 'lucide-react';
import { GameButton } from './ui/game-button';
import { GameIconButton } from './ui/game-icon-button';
import { GameCard } from './ui/game-card';
import { gameSocket } from '../../lib/gameSocket';
import p1Avatar from './image/player/p1.svg';
import p2Avatar from './image/player/p2.svg';
import p3Avatar from './image/player/p3.svg';

interface Player {
  id: string;
  nickname: string;
  avatar: string;
  isReady: boolean;
  isHost: boolean;
}

interface LobbyScreenProps {
  roomCode: string;
  players: Player[];
  currentPlayerId: string;
  onReady: () => void;
  onStartGame: () => void;
  onLeaveRoom: () => void;
}

const avatarImages = [p1Avatar, p2Avatar, p3Avatar];

interface ChatMessage {
  playerId: string;
  nickname: string;
  message: string;
  timestamp: number;
}

export function LobbyScreen({ 
  roomCode, 
  players, 
  currentPlayerId,
  onReady,
  onStartGame, 
  onLeaveRoom 
}: LobbyScreenProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const maxPlayers = 6;
  const emptySlots = Math.max(0, maxPlayers - players.length);
  const allReady = players.filter(p => !p.isHost).every(p => p.isReady);
  const canStart = currentPlayer?.isHost && players.length >= 3 && allReady;

  // 채팅 메시지 수신 리스너
  useEffect(() => {
    const handleChatMessage = (data: ChatMessage) => {
      console.log('📥 Received chat message:', data);
      setChatMessages(prev => [...prev, data]);
    };

    gameSocket.onChatMessage(handleChatMessage);

    return () => {
      gameSocket.offChatMessage(handleChatMessage);
    };
  }, []);

  // 채팅 메시지가 추가될 때마다 자동 스크롤
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // 채팅 메시지 전송
  const handleSendMessage = () => {
    if (chatInput.trim()) {
      gameSocket.sendChatMessage(chatInput.trim());
      setChatInput('');
    }
  };

  // Enter 키로 전송
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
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
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[390px] relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <GameIconButton 
            size="md"
            icon={<Menu className="w-6 h-6 text-white" />}
          />
          
          <div className="flex-1 mx-3 bg-[#3a4556] rounded-2xl px-4 py-3 border-[3px] border-[#1a2332] shadow-md flex items-center justify-center">
            <span className="text-white font-black text-sm text-center">게임 대기실 - 방 번호: {roomCode}</span>
          </div>
          
          <GameIconButton 
            size="md"
            icon={<Settings className="w-6 h-6 text-white" />}
          />
        </div>

        {/* Room Info */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#3a4556] rounded-2xl px-6 py-2 border-[3px] border-[#1a2332] shadow-md">
            <span className="text-white font-black text-sm">
              모드: 일반게임 | 인원: {players.length}/{maxPlayers}
            </span>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {players.map((player, index) => {
            const avatarSrc = avatarImages[index % avatarImages.length];
            return (
              <div key={player.id} className="flex flex-col items-center">
                <div className="relative mb-2">
                  {/* Avatar Circle */}
                  <div className="w-24 h-24 bg-[#5FB3D1] rounded-full border-[5px] border-white shadow-lg flex items-center justify-center overflow-hidden">
                    <img 
                      src={avatarSrc} 
                      alt={player.nickname}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Crown for Host */}
                  {player.isHost && (
                    <div className="absolute -top-2 -left-2 z-10">
                      <div className="bg-yellow-400 rounded-full p-1.5 border-2 border-yellow-500 shadow-lg">
                        <Crown className="w-6 h-6 text-yellow-700 fill-yellow-400" />
                      </div>
                    </div>
                  )}
                  
                  {/* Ready Check */}
                  {(player.isReady || player.isHost) && (
                    <div className="absolute -bottom-1 -right-1 z-10">
                      <div className="bg-green-500 rounded-full p-1 border-[3px] border-white shadow-lg">
                        <CheckCircle2 className="w-5 h-5 text-white fill-green-500" />
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Name Label */}
                <div className="bg-[#3a4556] rounded-full px-4 py-1 border-[3px] border-[#1a2332] shadow-sm">
                  <span className="text-white font-black text-xs">{player.nickname}</span>
                </div>
              </div>
            );
          })}
          
          {/* Empty Slots */}
          {Array.from({ length: emptySlots }).map((_, index) => (
            <div key={`empty-${index}`} className="flex flex-col items-center">
              <div className="w-24 h-24 border-[4px] border-dashed border-white/40 rounded-full flex items-center justify-center mb-2">
                <Users className="w-12 h-12 text-white/30" />
              </div>
              <div className="bg-[#5a6a7e]/60 rounded-full px-3 py-1 border-[3px] border-[#3a4556]/60">
                <span className="text-white/70 font-black text-xs">대기 중...</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Box */}
        <GameCard className="mb-4">
          <div className="space-y-2">
            {/* Chat Messages */}
            <div className="h-20 overflow-y-auto space-y-1 mb-2 scroll-smooth">
              {chatMessages.length === 0 ? (
                <p className="text-gray-400 text-sm italic text-center py-2">
                  채팅 메시지가 없습니다
                </p>
              ) : (
                <>
                  {chatMessages.map((msg, index) => (
                    <div key={index} className="text-sm">
                      <span className="font-black text-blue-600">{msg.nickname}:</span>{' '}
                      <span className="text-[#2a2a2a] font-semibold">{msg.message}</span>
                    </div>
                  ))}
                  {/* 스크롤 대상 요소 */}
                  <div ref={chatEndRef} />
                </>
              )}
            </div>
            
            {/* Chat Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="메시지를 입력하세요..."
                maxLength={100}
                className="flex-1 h-10 px-3 rounded-xl bg-[#D8C9B5] text-[#2a2a2a] font-semibold text-sm border-none shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] outline-none placeholder:text-[#6b5d4f]"
              />
              <button
                onClick={handleSendMessage}
                disabled={!chatInput.trim()}
                className="w-10 h-10 bg-[#4A9FD8] rounded-xl flex items-center justify-center border-[3px] border-[#2C5F8D] shadow-[0_3px_0_#2C5F8D] hover:brightness-110 active:translate-y-0.5 active:shadow-[0_1px_0_#2C5F8D] transition-all disabled:bg-gray-400 disabled:border-gray-500 disabled:cursor-not-allowed disabled:shadow-none"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </GameCard>

        {/* Bottom Control Panel */}
        <GameCard padding="sm">
          <div className="flex items-center gap-3">
            {/* Current Player Avatar */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-20 h-20 bg-[#5FB3D1] rounded-full border-[5px] border-white shadow-md flex items-center justify-center overflow-hidden">
                <img 
                  src={p1Avatar} 
                  alt="My Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-black text-[#2a2a2a] text-sm">나</span>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-lg">🏠</span>
                <span className="text-lg">💰</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-[#2a2a2a]">내 자본:</span>
                <span className="text-sm font-black text-red-600">12,000</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex-1 flex flex-col gap-2">
              {/* Start Game Button (Host) or Ready Button */}
              {currentPlayer?.isHost ? (
                <GameButton
                  variant="success"
                  size="md"
                  className="w-full"
                  onClick={onStartGame}
                  disabled={!canStart}
                >
                  게임 시작
                </GameButton>
              ) : currentPlayer?.isReady ? (
                <button
                  onClick={onReady}
                  className="w-full h-14 bg-[#ef4444] hover:brightness-110 rounded-2xl border-[3px] border-[#b91c1c] shadow-[0_5px_0_#b91c1c] text-white font-black text-xl flex items-center justify-center gap-2 active:translate-y-1 active:shadow-[0_2px_0_#b91c1c] transition-all"
                >
                  <CheckCircle2 className="w-6 h-6" />
                  준비 취소
                </button>
              ) : (
                <GameButton
                  variant="info"
                  size="md"
                  className="w-full"
                  onClick={onReady}
                >
                  준비
                </GameButton>
              )}
              
              {/* Bottom Buttons Row */}
              <div className="flex gap-2">
                <button
                  className="flex-1 h-12 bg-[#2196F3] hover:brightness-110 rounded-2xl border-[3px] border-[#0D47A1] shadow-[0_4px_0_#0D47A1] text-white font-black text-sm flex items-center justify-center gap-1 active:translate-y-1 active:shadow-[0_1px_0_#0D47A1] transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  초대하기
                </button>
                <button
                  onClick={onLeaveRoom}
                  className="flex-1 h-12 bg-[#dc2626] hover:brightness-110 rounded-2xl border-[3px] border-[#991b1b] shadow-[0_4px_0_#991b1b] text-white font-black text-sm active:translate-y-1 active:shadow-[0_1px_0_#991b1b] transition-all"
                >
                  나가기
                </button>
              </div>
            </div>
          </div>
        </GameCard>
      </div>
    </div>
  );
}
