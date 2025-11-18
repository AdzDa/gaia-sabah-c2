const initialGameState = {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isDraw: false,
    score: {
        X: 0,
        O: 0
    }   
};

const GAME_ACTIONS = {
    MAKE_MOVE: 'MAKE_MOVE',
    RESET_GAME: 'RESET_GAME',
    UPDATE_SCORE: 'UPDATE_SCORE'        
};

const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],      
];

export { initialGameState, GAME_ACTIONS, lines };