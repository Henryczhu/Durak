import { Club, Spade, Heart, Diamond, type LucideIcon } from "lucide-react";
import { Card, CardTitle, CardHeader, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { cn } from "@/lib/utils";
import { GameCard, Suit } from "@/features/cards/types"

const suitIconComponents: Record<Suit, LucideIcon> = {
    club: Club,
    spade: Spade,
    heart: Heart,
    diamond: Diamond,
  };


function rankToLabel(rank: number) {
    if (rank === 1) return "A";
    if (rank === 11) return "J";
    if (rank === 12) return "Q";
    if (rank === 13) return "K";
    return rank.toString();
}

export default function PlayingCardView({ suit, rank }: PlayingCardProps) {

    const isRed = suit === "heart" || suit === "diamond";
    const SuitIcon = suitIconComponents[suit];
    const isFaceCard = rank > 10;

    const rankColorClass = isRed ? "text-red-500" : "text-black dark:text-white";

    return (
        <Card className="bg-card w-[200px] h-[280px] flex flex-col relative">
            <CardHeader className="text-4xl p-2 space-y-0">
            <span
                className={cn("text-4xl", rankColorClass)}
                >
                {rankToLabel(rank)}
            </span>
            </CardHeader>
            {pipLayouts[rank]?.map((pos, i) => (
                <div
                    key={i}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: pos.x, top: pos.y }}
                    >
                        <SuitIcon
                            className={cn(
                                rankColorClass,
                                isFaceCard ? "w-16 h-16" : "w-8 h-8"
                            )}
                        />
                    </div>
            ))}
            <CardFooter className="text-4xl mt-auto self-end p-2 space-y-0">
                <span
                    className={cn("text-4xl", rankColorClass)}
                    >
                    {rankToLabel(rank)}
                </span>
            </CardFooter>
        </Card>
    )
}

interface PlayingCardProps {
    suit: Suit,
    rank: number
}

type PipPos = { x: string; y: string };

const pipLayouts: Record<number, PipPos[]> = {
  // Ace
  1: [{ x: "50%", y: "50%" }],

  // Two
  2: [
    { x: "50%", y: "25%" },
    { x: "50%", y: "75%" },
  ],

  // Three
  3: [
    { x: "50%", y: "25%" },
    { x: "50%", y: "50%" },
    { x: "50%", y: "75%" },
  ],

  // Four
  4: [
    { x: "25%", y: "25%" },
    { x: "75%", y: "25%" },
    { x: "25%", y: "75%" },
    { x: "75%", y: "75%" },
  ],

  // Five
  5: [
    { x: "25%", y: "25%" },
    { x: "75%", y: "25%" },
    { x: "50%", y: "50%" },
    { x: "25%", y: "75%" },
    { x: "75%", y: "75%" },
  ],

  // Six
  6: [
    { x: "25%", y: "25%" },
    { x: "75%", y: "25%" },
    { x: "25%", y: "50%" },
    { x: "75%", y: "50%" },
    { x: "25%", y: "75%" },
    { x: "75%", y: "75%" },
  ],

  // Seven
  7: [
    { x: "25%", y: "25%" },
    { x: "75%", y: "25%" },

    { x: "50%", y: "37.5%" },

    { x: "25%", y: "50%" },
    { x: "75%", y: "50%" },

    { x: "25%", y: "75%" },
    { x: "75%", y: "75%" },
  ],

  // Eight
  8: [
    { x: "25%", y: "25%" },
    { x: "75%", y: "25%" },

    { x: "50%", y: "37.5%" },

    { x: "25%", y: "50%" },
    { x: "75%", y: "50%" },

    { x: "50%", y: "62.5%" },

    { x: "25%", y: "75%" },
    { x: "75%", y: "75%" },
  ],


  // Nine
  9: [
    { x: "25%", y: "20%" },
    { x: "75%", y: "20%" },

    { x: "25%", y: "40%" },
    { x: "75%", y: "40%" },

    { x: "50%", y: "50%" },

    { x: "25%", y: "60%" },
    { x: "75%", y: "60%" },

    { x: "25%", y: "80%" },
    { x: "75%", y: "80%" },
  ],

  // Ten
  10: [
    { x: "25%", y: "23%" },
    { x: "75%", y: "23%" },

    { x: "50%", y: "32%" },

    { x: "25%", y: "41%" },
    { x: "75%", y: "41%" },

    { x: "25%", y: "59%" },
    { x: "75%", y: "59%" },

    { x: "50%", y: "68%" },

    { x: "25%", y: "77%" },
    { x: "75%", y: "77%" },
  ],

  // Jack
  11: [{ x: "50%", y: "50%" }],

  // Queen
  12: [{ x: "50%", y: "50%" }],

  // King
  13: [{ x: "50%", y: "50%" }],
};
