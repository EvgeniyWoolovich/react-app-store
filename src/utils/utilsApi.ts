

const getData = async (): Promise<{}>=> {
    const response = await fetch('https://fortnite-api.com/v2/shop')
    return await response.json()
}

export {getData}