import SingleSeries from "./SingleSeries";
import MultiSeries from "./MultiSeries";

export default function ChartD3({ title, data }) {
  const isMultiSeries = Array.isArray(data?.[0]?.[1]);

  return (
    <div style={{ marginBottom: "3rem" }}>
      <h2>{title}</h2>
      {isMultiSeries ? (
        <MultiSeries data={data} />
      ) : (
        <SingleSeries data={data} />
      )}
    </div>
  );
}
