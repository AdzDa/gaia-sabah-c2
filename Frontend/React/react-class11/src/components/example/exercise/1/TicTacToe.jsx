import React from 'react'
import { useState, useEffect, useReducer } from 'react'
import { initialGameState, GAME_ACTIONS, lines } from '../../../data/example/exercise/1/tic-tac-toe'

function gameReducer(state, action) {
    switch(action.type) {
        case GAME_ACTIONS.MAKE_MOVE: {
            const {index} = action.payload;
            if (state.board[index] || state.winner) {
                return state; 
            }

            const newBoard = state.board.slice();
            newBoard[index] = state.currentPlayer;

            const winner = calculateWinner(newBoard);
            const isDraw = !winner && newBoard.every(cell => cell !== null);

            return {
                board: newBoard,
                currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
                winner: winner,
                isDraw: isDraw,
                score: {
                    ...state.score,
                    ...(winner ? {[state.currentPlayer]: state.score[state.currentPlayer] + 1} : {})
                }
            };
        }
        case GAME_ACTIONS.RESET_GAME:
            return {
                ...state,
                board: Array(9).fill(null),
                currentPlayer: 'X',
                winner: null,
                isDraw: false
            };
        default:
            return state;
    }
};

function calculateWinner(board) {
    const data = lines;
    for (let [a, b, c] of data) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
};

export default function TicTacToe() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);  

  const handleCellClick = (index) => {
    dispatch({type: GAME_ACTIONS.MAKE_MOVE, payload: {index}});
  };

  const handleReset = () => {
    dispatch({type: GAME_ACTIONS.RESET_GAME});
  };

  return (
    <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
        <h2 className='text-[20px] font-bold'>Tic Tac Toe</h2>

        {/* Game Status */}
        <div className='text-center'>
            {state.winner ? (
                <p className='text-xl font-bold text-green-600'>
                    🎉 Player {state.winner} Wins!
                </p>
            ) : state.isDraw ? (
                <p className='text-xl font-bold text-yellow-600'>
                    🤝 It's a Draw!
                </p>
            ) : (
                <p className='text-lg font-semibold'>
                    Current Player: <span className='text-blue-600'>{state.currentPlayer}</span>
                </p>
            )}
        </div>

        {/* Game Board */}
        <div className='grid grid-cols-3 gap-2 w-fit mx-auto'>
            {state.board.map((cell, index) => (
                <button
                    key={index}
                    className={`w-20 h-20 text-2xl font-bold border-2 border-gray-400 rounded-lg 
                        ${cell ? 'bg-gray-100' : 'bg-white hover:bg-gray-50'} 
                        ${cell === 'X' ? 'text-blue-600' : 'text-red-600'}
                        ${!cell && !state.winner && !state.isDraw ? 'hover:shadow-md cursor-pointer' : 'cursor-not-allowed'}
                        transition-all duration-200`}
                    onClick={() => handleCellClick(index)}
                    disabled={!!cell || !!state.winner || state.isDraw}
                >
                    {cell}
                </button>
            ))}
        </div>

        <div className='flex flex-col space-y-[10px]'>
            <h3 className='font-bold text-[18px]'>Score: </h3>

            <div className='flex flex-col space-y-0.5'>
                <p><b>Player X:</b> {state.score.X}</p>
                <p><b>Player O:</b> {state.score.O}</p>
            </div>
        </div>

        <button
            className=''
            onClick={handleReset}
        >
            Reset Game
        </button>
    </div>
  )
}
