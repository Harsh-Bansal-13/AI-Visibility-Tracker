export default function PromptBreakdown({ data }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Prompt Breakdown</h2>

      {data.map((item, idx) => {
        
        const winner = Object.entries(item.counts)
          .filter(([_, count]) => count > 0)
          .sort((a, b) => b[1] - a[1])[0];

        return (
          <div key={idx} className="bg-white p-4 rounded shadow">
            <p className="font-medium mb-1">{item.prompt}</p>

            {winner && (
              <p className="text-xs text-gray-500 mb-2">
                🏆 Winner: <span className="font-medium">{winner[0]}</span> ({winner[1]} mentions)
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-2">
              {Object.entries(item.mentions).map(([brand, present]) => {
                const count = item.counts[brand];

                return (
                  <span
                    key={brand}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                      present
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {brand}: {present ? `✔ ${count}x` : "✖ 0x"}
                  </span>
                );
              })}
            </div>

            <details className="text-sm text-gray-600">
              <summary className="cursor-pointer">View AI Response</summary>
              <p className="mt-2 whitespace-pre-line">{item.response}</p>
            </details>
          </div>
        );
      })}
    </div>
  );
}
