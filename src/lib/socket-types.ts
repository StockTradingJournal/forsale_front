export interface SocketEmits {
  'room:create': (data: { nickname: string }) => void;
  'room:join': (data: { roomId: string; nickname: string }) => void;
  'room:ready': () => void;
  'game:start': () => void;
  'place_bid': (data: { amount: number }) => void;
  'pass_turn': () => void;
  'play_card': (data: { card_id: number }) => void;
}

export interface GameState {
  roomId: string;
  gameState: 'lobby' | 'playing';
  phase: string;
  players: Player[];
  currentProperties: number[];
  currentCheques: number[];
  currentBid: number;
  currentHighBidder: string | null;
  currentTurn: string | null;
  roundNumber: number;
  phase2RoundNumber: number;
  phase2Selections: Record<string, number>;
  allPlayersSelected: boolean;
}

export interface Player {
  id: string;
  nickname: string;
  avatar: string;
  isReady: boolean;
  isHost: boolean;
  coins: number;
  propertyCount: number;
  properties: number[];
  chequeCount: number;
  cheques: number[];
  totalChequeValue: number;
  currentBid: number;
  hasPassed: boolean;
  isCurrentTurn: boolean;
  selectedProperty: number | null;
  hasSelected: boolean;
}