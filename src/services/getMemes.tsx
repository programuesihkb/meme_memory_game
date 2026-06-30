type MemeData = {
    id: string;
    url: string;
    title: string;
};

type GiphyGif = {
    id: string;
    title: string;
    images: {
        fixed_width: {
            url: string;
        };
    };
};

const getMemes = async (signal?: AbortSignal, category: string = 'classic+meme'): Promise<MemeData[]> => {
    const response = await fetch(`/api/memes?category=${encodeURIComponent(category)}`, { signal });
    const data = await response.json();

    if (!response.ok || !Array.isArray(data.data)) {
        throw new Error(data.error ?? `API error ${response.status}`);
    }

    return data.data.map((gif: GiphyGif) => ({
        id: gif.id,
        url: gif.images.fixed_width.url,
        title: gif.title,
    }));
};

export default getMemes;
