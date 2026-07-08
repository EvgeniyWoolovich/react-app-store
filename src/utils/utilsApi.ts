import {ItemInfo} from "../type/type";
import {ApiResponse} from "../type/typeApi";

const formattedData = (data: (ItemInfo | null)[]): ItemInfo[] => {
    return data.filter((item: ItemInfo | null): item is ItemInfo => item !== null)
}

const removeDuplicate = (data: ItemInfo[]): ItemInfo[] => {
    return data.filter(
        (item: ItemInfo, index: number, self: ItemInfo[]): boolean =>
            index === self.findIndex(el => el.id === item.id)
    )
}

const prepareData = async (data: ApiResponse[]): Promise<(ItemInfo)[]> => {
    const itemInfo: (ItemInfo | null)[] = data.map((item: any): ItemInfo | null => {
        if (item.brItems?.length) {
            const brItem = item.brItems[0]
            return {
                id: brItem.id,
                name: brItem.name,
                description: brItem.description,
                image: {
                    icon: brItem.images.icon,
                    smallIcon: brItem.images.smallIcon,
                },
                price: {
                    regularPrice: item.regularPrice,
                    finalPrice: item.finalPrice,
                },
                rarity: {
                    displayValue: brItem.rarity.displayValue,
                    value: brItem.rarity.value,
                },
                colors: {
                    color1: item.colors.color1,
                    color2: item.colors.color2,
                    color3: item.colors.color3
                },
                set: brItem.set
                    ? {
                        text: brItem.set.text,
                        value: brItem.set.value,
                    }
                    : {
                        text: '',
                        value: '',
                    },
                itemType: {
                    displayValue: brItem.type.displayValue,
                    value: brItem.type.value,
                },
            }
        }

        return null
    })
    return removeDuplicate(formattedData(itemInfo))
}

const getDataCard = async (): Promise<ItemInfo[]> => {
    const response: Response = await fetch('https://fortnite-api.com/v2/shop')
    const responseJson = await response.json()
    return await prepareData(responseJson.data.entries)
}

export {getDataCard}