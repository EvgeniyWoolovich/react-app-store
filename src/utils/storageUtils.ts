import {StorageGood} from "../type/typeStorageGoods";

export const getGoodsStorage = (): StorageGood[] => {
    const data: string | null = localStorage.getItem('goods')
    return data ? JSON.parse(data) : []
}