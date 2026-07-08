type Price = {
    regularPrice: string;
    finalPrice: string;
}

type Image = {
    icon: string;
    smallIcon: string;
}

type Rarity = {
    displayValue: string;
    value: string;
}

type Set = {
    text: string;
    value: string;
}

type ItemType = {
    displayValue: string;
    value: string;
}

type Colors = {
    color1?: string,
    color2?: string,
    color3?: string
}

type ItemInfo = {
    id: string;
    name: string;
    description: string;
    image: Image;
    price: Price;
    rarity: Rarity;
    colors: Colors
    set?: Set;
    itemType: ItemType
}

export enum ToastStatus {
    statusOff = 'disable',
    statusOn = 'enabled'
}

type ToastInfo = {
    name: string,
    timeToOff: number,
    status: ToastStatus.statusOff | ToastStatus.statusOn
}

export type {Price, Image, Rarity, Set, ItemType, Colors, ItemInfo, ToastInfo}