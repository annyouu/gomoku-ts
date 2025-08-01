import React from 'react';
import { Player } from '../types/types';

type SquareProps = {
    value: Player;
    onClick: () => void;
};

export const Square = ({ value, onClick }: SquareProps) => {
    return (
        <button
        onClick={onClick}
        style={{
          width: 30,
          height: 30,
          fontSize: '20px',
          lineHeight: '30px',
          textAlign: 'center',
          padding: 0,
          margin: 0,
          border: '1px solid #999',
        }}
        >
            {value}
        </button>
    )
}