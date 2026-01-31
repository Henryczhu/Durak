"use client"

import PlayingCardView from "@/features/PlayingCard";
import { generateDeck, shuffleDeck } from "@/features/cards/deck";
import { GameCard } from "@/features/cards/types";
import { Button } from "@/components/ui/button"
import { useState } from "react";

export default function GamePage() {
    const [deck, setDeck] = useState(() => {
        const newDeck = generateDeck();
        return newDeck;
    });
    
    const handleShuffle = () => {
        const newDeck = [...deck];
        shuffleDeck(newDeck);
        setDeck(newDeck);
    }

    return (
        <div className="flex flex-col items-center py-4">
            <div className="mb-4">
                <Button onClick={handleShuffle}>Shuffle</Button>
            </div>
            <div className="grid grid-cols-5 gap-10">
                {deck.map((card) => (
                    <PlayingCardView key={`${card.suit}-${card.rank}`} suit={card.suit} rank={card.rank}></PlayingCardView> 
                ))}
            </div>
        </div>
    )
}