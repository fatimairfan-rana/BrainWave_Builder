const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

export async function fetchYoutubeVideosByTopic(topic) {
  if (!YOUTUBE_API_KEY) {
    throw new Error("YOUTUBE_API_KEY is not configured");
  }

  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    maxResults: "5",
    q: topic,
    key: YOUTUBE_API_KEY,
  });

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?${params.toString()}`
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`YouTube API error: ${res.status} ${text}`);
  }

  const data = await res.json();

  return (data.items || []).map((item) => ({
    videoId: item.id?.videoId,
    title: item.snippet?.title,
    description: item.snippet?.description,
    thumbnail: item.snippet?.thumbnails?.high?.url,
    channelTitle: item.snippet?.channelTitle,
  }));
}