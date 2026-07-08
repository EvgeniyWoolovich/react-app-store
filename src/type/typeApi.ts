type BrItem = {
    id: string;
    name: string;
    images: {
        icon: string;
        smallIcon: string;
    };
    rarity: {
        displayValue: string;
        value: string;
    };
    set?: {
        text: string;
        value: string;
    };
    type: {
        displayValue: string;
        value: string;
    };
}

export type ApiResponse = {
    regularPrice: number;
    finalPrice: number;
    brItems?: BrItem[];
}