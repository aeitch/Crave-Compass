import { userHistory, liveTrends } from '../data/mockData';

export const calculateCraveScore = (item) => {
    let score = 0;

    // 1. Personal Preference (Weight: 60%)
    // Check how many times user ordered items with matching tags
    const userTags = userHistory.flatMap(order => order.tags);
    const matchCount = item.tags.reduce((count, tag) => {
        return count + userTags.filter(t => t === tag).length;
    }, 0);

    // Normalize preference score (cap at 60)
    const preferenceScore = Math.min(matchCount * 10, 60);
    score += preferenceScore;

    // 2. Social Proof / Live Trends (Weight: 30%)
    // Check if item tags match current trending topics
    const trendScore = item.tags.reduce((acc, tag) => {
        const trend = liveTrends.find(t => t.tag === tag);
        return acc + (trend ? trend.velocity : 0);
    }, 0);

    // Average the trend velocity of matching tags, weight it to max 30
    const avgTrend = item.tags.length > 0 ? trendScore / item.tags.length : 0;
    score += (avgTrend * 0.3);

    // 3. Random "Chaos" Factor (Weight: 10%) - simulates time/weather/randomness
    score += Math.random() * 10;

    return Math.min(Math.round(score), 100); // Cap at 100%
};
