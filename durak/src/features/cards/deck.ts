import { GameCard, Suit } from "@/features/cards/types"

const suits: Suit[] = ["club", "spade", "heart", "diamond"];
const ranks = [1,2,3,4,5,6,7,8,9,10,11,12,13];


function getRandomInt(min: number, max: number): number {
    const range = max - min;
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return min + (array[0] % range);
}

export function generateDeck(): GameCard[] {
    return suits.flatMap((suit) =>
    ranks.map((rank) => ({ suit, rank })))
}

export function shuffleDeck(deck: GameCard[]) {
    for (let i = deck.length-1; i > 0; i--) {
        let j = getRandomInt(0, i+1);
        let t : GameCard = deck[i];
        deck[i] = deck[j];
        deck[j] = t;
    }
}
