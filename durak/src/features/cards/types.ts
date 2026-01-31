export type Suit = "club" | "spade" | "heart" | "diamond";
export type Rank = 1|2|3|4|5|6|7|8|9|10|11|12|13;

export type GameCard = {
    suit: Suit,
    rank: number;
}