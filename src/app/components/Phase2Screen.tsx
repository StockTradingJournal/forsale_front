import React, { useState } from 'react';
import { GameState } from '../../lib/socket-types';

interface Phase2ScreenProps {
  gameState: GameState;
  currentPlayerId: string;
  onPlayCard: (cardId: number) => void;
}

export const Phase2Screen: React.FC<Phase2ScreenProps> = ({
  gameState,
  currentPlayerId,
  onPlayCard,
}) => {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  
  const currentPlayer = gameState.players.find(p => p.id === currentPlayerId);
  
  if (!currentPlayer) {
    return <div>플레이어를 찾을 수 없습니다.</div>;
  }

  const handleCardSelect = (cardId: number) => {
    if (currentPlayer.hasSelected) return;
    setSelectedCard(cardId);
  };

  const handleConfirmSelection = () => {
    if (selectedCard !== null && !currentPlayer.hasSelected) {
      onPlayCard(selectedCard);
      setSelectedCard(null);
    }
  };

  // Money card images mapping
  // 0원 → money_card0, 2000원 → money_card1, ..., 15000원 → money_card14
  const getMoneyCardImage = (value: number) => {
    const moneyCardValues = [0, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000, 12000, 13000, 15000];
    const index = moneyCardValues.indexOf(value);
    if (index === -1) return '';
    return `/src/app/components/image/money_card/money_card${index}.svg`;
  };

  // Property card images mapping
  const getPropertyCardImage = (value: number) => {
    return `/src/app/components/image/real_estate/property_${value.toString().padStart(2, '0')}.svg`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-800 to-pink-700 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Phase 2: 부동산 판매</h1>
          <p className="text-xl text-white/80">라운드 {gameState.phase2RoundNumber}</p>
        </div>

        {/* Current Cheques */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">이번 라운드 수표</h2>
          <div className="flex justify-center gap-4">
            {gameState.currentCheques.map((cheque, index) => (
              <div key={index} className="relative">
                <img
                  src={getMoneyCardImage(cheque)}
                  alt={`$${cheque.toLocaleString()}`}
                  className="w-32 h-48 object-contain drop-shadow-2xl"
                />
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/70 px-3 py-1 rounded text-white text-sm font-bold">
                  ${cheque.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reveal Section - Show when all players have selected */}
        {gameState.allPlayersSelected && (
          <div className="mb-12 bg-white/10 backdrop-blur-md rounded-lg p-8 border-2 border-yellow-400">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">🎉 결과 공개!</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {gameState.players
                .map(player => ({
                  ...player,
                  sortKey: player.selectedProperty || 0
                }))
                .sort((a, b) => b.sortKey - a.sortKey)
                .map((player, index) => (
                  <div
                    key={player.id}
                    className={`p-6 rounded-lg border-4 ${
                      player.id === currentPlayerId
                        ? 'bg-yellow-500/30 border-yellow-400'
                        : 'bg-white/20 border-white/30'
                    }`}
                  >
                    <div className="text-center mb-3">
                      <span className="text-2xl font-bold text-white">{index + 1}등</span>
                    </div>
                    <div className="text-white font-bold text-lg mb-2">{player.nickname}</div>
                    <div className="flex justify-center mb-2">
                      {player.selectedProperty && (
                        <img
                          src={getPropertyCardImage(player.selectedProperty)}
                          alt={`Property ${player.selectedProperty}`}
                          className="w-20 h-28 object-contain"
                        />
                      )}
                    </div>
                    <div className="text-center">
                      <span className="bg-white/90 px-2 py-1 rounded font-bold text-blue-600">
                        부동산 {player.selectedProperty}
                      </span>
                    </div>
                    <div className="text-center mt-2 text-green-400 font-bold">
                      → ${gameState.currentCheques[index]?.toLocaleString() || '0'} 획득
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Player Status */}
        {!gameState.allPlayersSelected && (
          <div className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gameState.players.map((player) => (
                <div
                  key={player.id}
                  className={`p-4 rounded-lg ${
                    player.id === currentPlayerId
                      ? 'bg-yellow-500/30 border-2 border-yellow-400'
                      : 'bg-white/10'
                  } ${player.hasSelected ? 'border-green-500 border-2' : ''}`}
                >
                  <div className="text-white font-bold">{player.nickname}</div>
                  <div className="text-white/70 text-sm">
                    {player.hasSelected ? '✓ 선택 완료' : '선택 중...'}
                  </div>
                  <div className="text-white/70 text-sm">
                    보유 카드: {player.properties.length}장
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Properties */}
        {!gameState.allPlayersSelected && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">내 부동산 카드</h2>
            {currentPlayer.hasSelected ? (
              <div className="text-center p-8 bg-green-500/20 rounded-lg border-2 border-green-400">
                <p className="text-2xl text-white font-bold">카드를 선택했습니다!</p>
                <p className="text-white/70 mt-2">다른 플레이어를 기다리는 중...</p>
              </div>
            ) : (
              <>
                <div className="flex justify-center gap-4 flex-wrap mb-4">
                  {currentPlayer.properties.map((propertyValue) => (
                    <div
                      key={propertyValue}
                      onClick={() => handleCardSelect(propertyValue)}
                      className={`cursor-pointer transition-all transform hover:scale-110 ${
                        selectedCard === propertyValue
                          ? 'ring-4 ring-yellow-400 scale-110'
                          : ''
                      }`}
                    >
                      <img
                        src={getPropertyCardImage(propertyValue)}
                        alt={`Property ${propertyValue}`}
                        className="w-32 h-48 object-contain drop-shadow-2xl"
                      />
                      <div className="text-center mt-2">
                        <span className="bg-white/90 px-3 py-1 rounded font-bold text-lg">
                          {propertyValue}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                {selectedCard !== null && (
                  <div className="text-center">
                    <button
                      onClick={handleConfirmSelection}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-all"
                    >
                      선택 확정
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* My Score */}
        <div className="text-center">
          <div className="inline-block bg-white/20 backdrop-blur-md rounded-lg p-6">
            <p className="text-white/70 mb-2">현재 점수</p>
            <p className="text-4xl font-bold text-white">
              ${currentPlayer.totalChequeValue.toLocaleString()}
            </p>
            <p className="text-white/70 text-sm mt-2">
              (남은 자금: ${currentPlayer.coins.toLocaleString()})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
