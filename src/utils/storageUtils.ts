import {StorageGood} from "../type/typeStorageGoods";
import {ItemInfo} from "../type/type";

export const getGoodsStorage = (): StorageGood[] => {
    const goods: string | null = localStorage.getItem('goods')
    if (!goods?.length) {
        return []
    }

    return JSON.parse(goods ? goods : '')
}

export const addGoodInStorage = (card: ItemInfo): StorageGood[] => {
    const good: StorageGood = {
        id: card.id,
        name: card.name,
        price: card.price.finalPrice,
        count: 1,
    }

    const data: StorageGood[] | undefined = getGoodsStorage()

    if (!data) {
        return [good]
    }

    if (data.find((element: StorageGood): boolean => element.id === card.id)) {
        return [...data]
    }

    localStorage.setItem('goods', JSON.stringify([...data, good]))
    return [...data, good];
}

export const incrementGoodInStorage = (id: string): StorageGood[] => {
    const data: StorageGood[] = getGoodsStorage()
    if (!data.find((element: StorageGood): boolean => element.id === id)) {
        return data
    }

    const findCard = data.find((card) => card.id === id);
    if (!findCard) {
        return data
    }
    findCard.count += 1

    localStorage.setItem('goods', JSON.stringify(data))
    return data;
}

export const decrementGoodInStorage = (id: string): StorageGood[] => {
    const data: StorageGood[] = getGoodsStorage()
    if (!data.find((element: StorageGood): boolean => element.id === id)) {
        return data
    }

    const findCard = data.find((card) => card.id === id);
    if (!findCard) {
        return data
    }
    findCard.count -= 1

    if (findCard.count < 1) {
        return deleteGoodInStorage(id)
    }

    localStorage.setItem('goods', JSON.stringify(data))
    return data;
}

export const deleteGoodInStorage = (id: string): StorageGood[] => {
    const data: StorageGood[] = getGoodsStorage()

    localStorage.setItem('goods', JSON.stringify(
        [...data.filter((card: StorageGood): boolean => card.id !== id)]))
    return [...data.filter((card: StorageGood): boolean => card.id !== id)];
}
