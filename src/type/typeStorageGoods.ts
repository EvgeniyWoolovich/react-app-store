export type StorageGood = {
    id: string;
    name: string;
    price: string;
    count: number
}

export type StorageGoods = {
    goods?: StorageGood[]
}