// ゲームの盤面管理
import React, { useState } from 'react';
import {Player , BoardState } from '../types/types';
import { Square } from './Square';

const BOARD_SIZE = 3;

export const Board = () => {
    const [board, setBoard] = useState<BoardState>(
        Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null))
    );
    const [currentPlayer, setCurrentPlayer] = useState<Player>('⚪');

    const handleClick = (row: number, col: number) => {
        if (board[row][col] !== null) return;
    
        const newBoard = board.map(rowArr => rowArr.slice());
        newBoard[row][col] = currentPlayer;
    
        setBoard(newBoard);
        setCurrentPlayer(currentPlayer === '⚪' ? 'x' : '⚪');
      };

    return (
        <div>
            <div>現在の手番: {currentPlayer}</div>
            <div style={{ display: 'inline-block', border: '2px solid black' }}>
                {board.map((rowArr, row) => (
                    <div key={row} style={{ display: 'flex' }}>
                        {rowArr.map((cell, col) => (
                             <Square
                             key={col}
                             value={cell}
                             onClick={() => handleClick(row, col)}
                           />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}