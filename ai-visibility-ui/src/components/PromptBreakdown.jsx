export default function PromptBreakdown({ data }) {
    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Prompt Breakdown</h2>

            {data.map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded shadow">
                    <p className="font-medium mb-2">{item.prompt}</p>

                    <div className="flex gap-4 mb-2">
                        {Object.entries(item.mentions).map(([brand, present]) => (

                            <span key={brand}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${present
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {brand}: {present ? "✔ Mentioned" : "✖ Not Mentioned"}
                            </span>

                        ))}
                    </div>

                    <details className="text-sm text-gray-600">
                        <summary className="cursor-pointer">View AI Response</summary>
                        <p className="mt-2 whitespace-pre-line">{item.response}</p>
                    </details>
                </div>
            ))}
        </div>
    );
}
