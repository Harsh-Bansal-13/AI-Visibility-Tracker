export default function Leaderboard({ data }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Brand</th>
            <th className="p-2">AI Visibility</th>
            <th className="p-2">Citation Share</th>
            <th className="p-2">First Mention</th>
            <th className="p-2">Mentions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.brand} className="border-t">
              <td className="p-2 font-medium">{row.brand}</td>
              <td className="p-2 text-center">{row.aiVisibility}%</td>
              <td className="p-2 text-center">{row.citationShare}%</td>
              <td className="p-2 text-center">{row.firstMentionRate}%</td>
              <td className="p-2 text-center">{row.mentions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
