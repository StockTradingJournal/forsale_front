'use client';

import { useState, useEffect } from 'react';
import { GameScreen } from './GameScreen';
import { Phase2Screen } from './Phase2Screen';
import { GameState, Player } from '../../lib/socket-types';

interface GameContainerProps {
  gameState: GameState;
  currentPlayerId: string;
  onBid: (amount: number) => void;
  onPass: () => void;
  onPlayCard: (cardId: number) => void;
}

export function GameContainer({ gameState, currentPlayerId, onBid, onPass, onPlayCard }: GameContainerProps) {
  // Transform the game state data for the GameScreen component
  const transformedPlayers: Player[] = gameState.players.map(player => ({
    ...player,
    avatar: '👤', // Default avatar
  }));

  // Render different screens based on game phase
  if (gameState.phase === 'phase2_selling') {
    return (
      <Phase2Screen
        gameState={gameState}
        currentPlayerId={currentPlayerId}
        onPlayCard={onPlayCard}
      />
    );
  }

  // Phase 1 - Bidding
  return (
    <GameScreen
      players={transformedPlayers}
      currentPlayerId={currentPlayerId}
      propertyCards={gameState.currentProperties.map((value) => ({
        id: value,
        value,
        name: 'Property',
        icon: '🏠',
        color: 'bg-blue-500'
      }))}
      currentBid={gameState.currentBid}
      currentBidder={gameState.currentHighBidder ? 
        gameState.players.find(p => p.id === gameState.currentHighBidder)?.nickname || 'Unknown' : 
        'None'}
      roundNumber={gameState.roundNumber}
      timeRemaining="00:30"
      onBid={onBid}
      onPass={onPass}
    />
  );
}