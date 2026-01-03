export default function SummaryCards({ summary }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      <Card title="Prompts Analyzed" value={summary.totalPrompts} />
      <Card title="Brands Tracked" value={summary.brandsTracked} />
      <Card title="Total Mentions" value={summary.totalMentions} />
      <Card
        title="Top Brand"
        value={`${summary.topBrand.brand} (${summary.topBrand.citationShare}%)`}
      />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
