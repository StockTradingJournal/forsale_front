import React, { useState, useEffect } from 'react';
import { Menu, Settings, Plus } from 'lucide-react';
import coinSvg from './image/coin.svg';
import p1Avatar from './image/player/p1.svg';
import p2Avatar from './image/player/p2.svg';
import p3Avatar from './image/player/p3.svg';
import p4Avatar from './image/player/p4.svg';
import p5Avatar from './image/player/p5.svg';
import backgroundSvg from './image/background.svg';
import boardSvg from './image/board.svg';

// Property images mapping
const propertyImages: { [key: number]: string } = {};
for (let i = 1; i <= 30; i++) {
  const num = i.toString().padStart(2, '0');
  propertyImages[i] = `/src/app/components/image/real_estate/property_${num}.svg`;
}

interface Player {
  id: string;
  nickname: string;
  avatar: string;
  isReady: boolean;
  isHost: boolean;
  hasPassed?: boolean;
  isCurrentTurn?: boolean;
  coins: number;
  currentBid: number;
  properties: number[];
}

interface PropertyCard {
  id: number;
  value: number;
  name: string;
  icon: string;
  color: string;
}

interface GameScreenProps {
  players: Player[];
  currentPlayerId: string;
  propertyCards: PropertyCard[];
  currentBid: number;
  currentBidder: string;
  roundNumber: number;
  timeRemaining: string;
  onBid: (amount: number) => void;
  onPass: () => void;
}

const avatarImages = [p1Avatar, p2Avatar, p3Avatar, p4Avatar, p5Avatar];

// 기준 디자인 크기 (iPhone 14 Pro Max 기준)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

export function GameScreen({
  players,
  currentPlayerId,
  propertyCards,
  currentBid,
  currentBidder,
  roundNumber,
  timeRemaining,
  onBid,
  onPass
}: GameScreenProps) {
  const [sliderValue, setSliderValue] = useState(1000);
  const [timeProgress, setTimeProgress] = useState(100);
  const [scale, setScale] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  
  // Find current player index for avatar
  const currentPlayerIndex = players.findIndex(p => p.id === currentPlayerId);
  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const myAvatar = currentPlayerIndex >= 0 ? avatarImages[currentPlayerIndex % avatarImages.length] : p1Avatar;
  const myProperties = currentPlayer?.properties || [];
  const myCapital = currentPlayer?.coins || 12000;
  const myCurrentBid = currentPlayer?.currentBid || 0;
  
  // Find current highest bidder's avatar
  const highestBidderPlayer = players.find(p => p.nickname === currentBidder);
  const highestBidderIndex = highestBidderPlayer ? players.findIndex(p => p.id === highestBidderPlayer.id) : -1;
  const highestBidderAvatar = highestBidderIndex >= 0 ? avatarImages[highestBidderIndex % avatarImages.length] : p3Avatar;
  
  const minBid = Math.max(currentBid + 1000, 1000);

  useEffect(() => {
    setSliderValue(minBid);
  }, [minBid]);

  // 스케일 계산
  useEffect(() => {
    const calculateScale = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      const scaleX = windowWidth / BASE_WIDTH;
      const scaleY = windowHeight / BASE_HEIGHT;
      
      // 화면에 딱 맞게 (스크롤 방지)
      const newScale = Math.min(scaleX, scaleY);
      setScale(newScale);
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  // Time bar animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeProgress(prev => {
        if (prev <= 0) return 100;
        return prev - 0.5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setSliderValue(Math.round(value / 1000) * 1000);
  };

  const handleQuickBid = (amount: number) => {
    setSliderValue(prev => Math.min(prev + amount, myCapital));
  };

  const handleBid = () => {
    if (sliderValue >= minBid) {
      onBid(sliderValue);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${backgroundSvg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Game Container */}
      <div className="relative z-10 w-full h-full flex justify-center overflow-hidden">
        <div 
          style={{
            width: BASE_WIDTH,
            height: BASE_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top center'
          }}
        >
          <div className="w-full flex flex-col gap-1.5 p-2 pt-2.5">
            
            {/* Top Bar */}
            <div className="relative">
              <div className="bg-[#3a4556] rounded-2xl px-4 py-2 border-[3px] border-[#1a2332] shadow-lg flex items-center justify-between">
                <button className="w-8 h-8 flex items-center justify-center">
                  <Menu className="w-5 h-5 text-white" />
                </button>
                <div className="flex-1 mx-2">
                  <div className="text-white font-black text-xs text-center mb-1">
                    라운드 {roundNumber}/4 - 경매 단계
                  </div>
                  <div className="relative h-5 bg-[#2a3442] rounded-full overflow-hidden border-2 border-[#1a2332]">
                    <div 
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#FFD700] to-[#FFA500] transition-all duration-300 ease-linear"
                      style={{ width: `${timeProgress}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-black text-[10px] drop-shadow-md flex items-center gap-1">
                        ⏱ {timeRemaining || '00:30m'}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="w-8 h-8 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Players Row */}
            <div className="flex justify-center gap-1.5">
              {players.slice(0, 6).map((player, index) => {
                const avatarSrc = avatarImages[index % avatarImages.length];
                const isPassed = player.hasPassed;
                const isCurrent = player.isCurrentTurn;
                const playerCount = Math.min(players.length, 6);
                const avatarSize = playerCount >= 6 ? 52 : 58;
                
                return (
                  <div key={player.id} className="flex flex-col items-center relative">
                    <div 
                      className={`rounded-full border-[3px] ${
                        isCurrent ? 'border-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.8)]' :
                        isPassed ? 'border-gray-400 opacity-40' : 'border-white'
                      } shadow-lg flex items-center justify-center overflow-hidden bg-white relative`}
                      style={{ width: avatarSize, height: avatarSize }}
                    >
                      <img 
                        src={avatarSrc} 
                        alt={player.nickname}
                        className="w-full h-full object-cover"
                      />
                      {isPassed && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="bg-red-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded transform -rotate-12 border-2 border-white">
                            PASS
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="mt-1 bg-[#3a4556] rounded-full px-2 py-0.5 border-[2px] border-[#1a2332]">
                      <span className="text-white font-black text-[10px]">{player.nickname}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Table Area */}
            <div className="relative px-3 py-12 mb-0">
              <div 
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: `url(${boardSvg})`,
                  backgroundSize: 'contain',
                  backgroundPosition: 'center bottom',
                  backgroundRepeat: 'no-repeat',
                  zIndex: 1,
                  transform: 'scale(1.5) translateY(35px)'
                }}
              />
              
              <div className="grid grid-cols-3 gap-2.5 relative" style={{ zIndex: 2 }}>
                {propertyCards.slice(0, 6).map((card, index) => (
                  <div key={card.id} className="flex flex-col items-center">
                    <div className="flex gap-0.5 mb-1.5 relative" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
                      {[...Array(Math.min(3, (index % 3) + 2))].map((_, i) => (
                        <div 
                          key={i}
                          className="relative"
                          style={{
                            transform: `translateY(${i * -2}px)`,
                            zIndex: i
                          }}
                        >
                          <img src={coinSvg} alt="coin" className="w-7 h-7" />
                        </div>
                      ))}
                    </div>
                    
                    <div className="relative w-full">
                      <div className="absolute inset-0 bg-black/40 rounded-xl translate-y-1 blur-sm" />
                      <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border-[3px] border-[#2a2a2a] shadow-xl">
                        <img 
                          src={propertyImages[card.value] || propertyImages[1]} 
                          alt={`Property ${card.value}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Yellow Box */}
            <div className="relative z-10 flex justify-center -mt-8 mb-10 px-2">
              <div className="absolute inset-0 bg-black/25 rounded-3xl translate-y-2 blur-md max-w-[340px] mx-auto" />
              
              <div className="relative bg-gradient-to-b from-[#FFD700] to-[#FFC700] rounded-3xl px-5 py-3 border-[4px] border-[#DAA520] shadow-2xl w-full max-w-[340px]">
                <div className="absolute -top-2 -right-2 w-10 h-10 animate-bounce" style={{ animationDuration: '3s' }}>
                  <img src={coinSvg} alt="coin" className="w-full h-full drop-shadow-lg" />
                </div>
                <div className="absolute -bottom-1.5 -left-1.5 w-8 h-8">
                  <img src={coinSvg} alt="coin" className="w-full h-full drop-shadow-lg" />
                </div>
                <div className="absolute top-1 -right-6 w-7 h-7">
                  <img src={coinSvg} alt="coin" className="w-full h-full drop-shadow-lg" />
                </div>
                <div className="absolute -top-0.5 -left-2 w-7 h-7">
                  <img src={coinSvg} alt="coin" className="w-full h-full drop-shadow-lg" />
                </div>
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex-1">
                    <div className="text-[#8B4513] font-black text-[11px] mb-0.5">현재 최고가:</div>
                    <div className="text-[#8B4513] font-black text-[32px] leading-none tracking-tight">
                      {currentBid > 0 ? currentBid.toLocaleString() : '-'}
                    </div>
                  </div>
                  
                  {currentBid > 0 && currentBidder && currentBidder !== 'None' ? (
                    <div className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1.5 border-3 border-white shadow-lg">
                      <div className="w-8 h-8 rounded-full border-[3px] border-white bg-white flex items-center justify-center overflow-hidden shadow-md">
                        <img src={highestBidderAvatar} alt="bidder" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[#8B4513] font-black text-sm">{currentBidder}'s</span>
                    </div>
                  ) : (
                    <div className="flex items-center bg-white/60 rounded-full px-3 py-1.5 border-3 border-white shadow-lg">
                      <span className="text-[#8B4513] font-black text-xs">입찰 대기 중</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Property Cards Stack - Right Side */}
            {myProperties.length > 0 && (
              <div className="absolute right-4 bottom-32 z-10">
                <div
                  className="relative transition-transform duration-300 ease-in-out"
                  style={{
                    transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {myProperties.map((propertyValue, index) => {
                    const offsetY = isHovered ? index * -50 : index * -12;
                    return (
                      <div
                        key={propertyValue}
                        className="absolute transition-all duration-300 ease-in-out"
                        style={{
                          transform: `translateY(${offsetY}px)`,
                          zIndex: index,
                          bottom: 0,
                          right: 0,
                        }}
                      >
                        <div className="relative w-16 h-24 bg-white rounded-lg shadow-xl border-2 border-gray-300 overflow-hidden">
                          <img
                            src={propertyImages[propertyValue]}
                            alt={`Property ${propertyValue}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 left-1 bg-white/90 rounded px-1.5 py-0.5 shadow-sm">
                            <span className="text-xs font-black text-blue-600">
                              {propertyValue}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {/* Placeholder for stack height */}
                  <div 
                    className="w-16 h-24 opacity-0"
                    style={{
                      marginBottom: isHovered ? `${(myProperties.length - 1) * 50}px` : `${(myProperties.length - 1) * 12}px`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Control Panel */}
            <div className="relative z-0 px-2">
              <div className="absolute inset-0 bg-black/30 rounded-3xl translate-y-2 blur-md" />
              
              <div className="relative bg-[#F5E8DA] rounded-3xl p-3 border-[4px] border-[#2a2a2a] shadow-2xl">
                <div className="flex items-start gap-2.5">
                  <div className="flex flex-col items-center gap-1 min-w-[65px]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-black/30 rounded-full translate-y-1 blur-sm" />
                      <div className="relative w-14 h-14 bg-white rounded-full border-[4px] border-white shadow-lg flex items-center justify-center overflow-hidden">
                        <img src={myAvatar} alt="My Avatar" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span className="text-[#2a2a2a] font-black text-xs">나</span>
                    <div className="flex items-center gap-0.5">
                      <img src={coinSvg} alt="coin" className="w-4 h-4" />
                      <img src={coinSvg} alt="coin" className="w-4 h-4 -ml-1.5" />
                    </div>
                    <div className="text-center">
                      <div className="text-[9px] font-bold text-[#666]">내 자본:</div>
                      <div className="text-xs font-black text-red-600">{myCapital.toLocaleString()}</div>
                      {myCurrentBid > 0 && (
                        <div className="text-[9px] font-bold text-blue-600 mt-0.5">
                          입찰: {myCurrentBid.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-1.5">
                    <div className="bg-white/70 rounded-xl p-2 border-2 border-[#D8C9B5] shadow-inner">
                      <input
                        type="range"
                        min={minBid}
                        max={myCapital}
                        step={1000}
                        value={sliderValue}
                        onChange={handleSliderChange}
                        className="w-full h-2 bg-[#D8C9B5] rounded-lg appearance-none cursor-pointer slider-thumb"
                        style={{
                          background: `linear-gradient(to right, #2196F3 0%, #2196F3 ${((sliderValue - minBid) / (myCapital - minBid)) * 100}%, #D8C9B5 ${((sliderValue - minBid) / (myCapital - minBid)) * 100}%, #D8C9B5 100%)`
                        }}
                      />
                      <div className="text-center mt-1">
                        <span className="text-[#2196F3] font-black text-base">{sliderValue.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleQuickBid(1000)}
                        className="flex-1 h-9 bg-[#2196F3] hover:brightness-110 active:scale-95 rounded-xl border-[3px] border-[#0D47A1] shadow-[0_4px_0_#0D47A1] active:translate-y-1 flex items-center justify-center transition-all"
                      >
                        <Plus className="w-3.5 h-3.5 text-white" />
                        <span className="text-white font-black text-xs ml-0.5">1,000</span>
                      </button>
                      
                      <button
                        onClick={() => handleQuickBid(2000)}
                        className="flex-1 h-9 bg-[#2196F3] hover:brightness-110 active:scale-95 rounded-xl border-[3px] border-[#0D47A1] shadow-[0_4px_0_#0D47A1] active:translate-y-1 flex items-center justify-center transition-all"
                      >
                        <Plus className="w-3.5 h-3.5 text-white" />
                        <span className="text-white font-black text-xs ml-0.5">2,000</span>
                      </button>
                    </div>

                    <button
                      onClick={handleBid}
                      disabled={sliderValue < minBid}
                      className="w-full h-12 bg-gradient-to-b from-[#7ED321] to-[#6BB91A] hover:brightness-110 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl border-[3px] border-[#1f3f0a] shadow-[0_4px_0_#1f3f0a] active:translate-y-1 transition-all flex flex-col items-center justify-center"
                    >
                      <div className="text-white font-black text-lg leading-none">BID</div>
                      <div className="text-white/90 font-bold text-[9px] mt-0.5">
                        ({sliderValue.toLocaleString()}원 입찰하기)
                      </div>
                    </button>

                    <button
                      onClick={onPass}
                      className="w-full h-12 bg-gradient-to-b from-[#ef4444] to-[#dc2626] hover:brightness-110 active:scale-98 rounded-xl border-[3px] border-[#991b1b] shadow-[0_4px_0_#991b1b] active:translate-y-1 transition-all flex flex-col items-center justify-center"
                    >
                      <div className="text-white font-black text-lg leading-none">PASS</div>
                      <div className="text-white/90 font-bold text-[9px] mt-0.5">
                        (포기, 패널티 {(myCurrentBid - Math.floor(myCurrentBid / 2 / 1000) * 1000).toLocaleString()})
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          border: 3px solid #2196F3;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .slider-thumb::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          border: 3px solid #2196F3;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
      ` }} />
    </div>
  );
}
