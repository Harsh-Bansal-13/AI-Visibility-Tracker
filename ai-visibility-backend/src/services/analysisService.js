const { normalize, countOccurrences, firstIndex } = require("../utils/textUtils");

function analyzeResponses(aiResults, brands) {
    const totalPrompts = aiResults.length;

    const brandStats = {};
    brands.forEach(b => {
        brandStats[b] = {
            mentions: 0,
            promptsAppearedIn: 0,
            firstMentions: 0
        };
    });

    const promptAnalysis = [];

    aiResults.forEach(({ prompt, response }) => {
        const text = normalize(response);
        const mentions = {};
        const counts = {};
        const positions = {};

        brands.forEach(brand => {
            const b = brand.toLowerCase();
            const count = countOccurrences(text, b);

            mentions[brand] = count > 0;
            counts[brand] = count;
            positions[brand] = firstIndex(text, b);

            if (count > 0) {
                brandStats[brand].mentions += count;
                brandStats[brand].promptsAppearedIn += 1;
            }
        });


        const firstBrand = Object.entries(positions)
            .filter(([_, idx]) => idx >= 0)
            .sort((a, b) => a[1] - b[1])[0];

        if (firstBrand) {
            brandStats[firstBrand[0]].firstMentions += 1;
        }

        promptAnalysis.push({ prompt, mentions, counts, response });
    });

    const totalMentions = Object.values(brandStats)
        .reduce((sum, b) => sum + b.mentions, 0);

    const leaderboard = brands.map(brand => ({
        brand,
        aiVisibility: Number(
            ((brandStats[brand].promptsAppearedIn / totalPrompts) * 100).toFixed(1)
        ),
        citationShare: totalMentions
            ? Number(((brandStats[brand].mentions / totalMentions) * 100).toFixed(1))
            : 0,
        firstMentionRate: brandStats[brand].promptsAppearedIn
            ? Number(
                (
                    (brandStats[brand].firstMentions /
                        brandStats[brand].promptsAppearedIn) *
                    100
                ).toFixed(1)
            )
            : 0,
        mentions: brandStats[brand].mentions
    }));

    leaderboard.sort((a, b) => b.citationShare - a.citationShare);

    return {
        summary: {
            totalPrompts,
            brandsTracked: brands.length,
            totalMentions,
            topBrand: leaderboard[0]
        },
        leaderboard,
        promptAnalysis
    };
}

module.exports = { analyzeResponses };
