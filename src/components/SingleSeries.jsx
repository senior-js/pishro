import * as d3 from "d3";
import { useEffect, useRef } from "react";

export default function SingleSeries({ data }) {
  const ref = useRef();

  useEffect(() => {
    d3.select(ref.current).selectAll("*").remove();

    const filteredData = data.filter(([_, val]) => val !== null);

    const width = 930;
    const height = 250;

    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", 1000)
      .attr("height", 300)
      .append("g")
      .attr("transform", `translate(40,20)`);

    const x = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, d => d[0]))
      .range([0, width]);

    const y = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, d => d[1]))
      .range([height, 0]);

    svg.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(x));
    svg.append("g").call(d3.axisLeft(y));

    svg
      .append("path")
      .datum(filteredData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2)
      .attr(
        "d",
        d3
          .line()
          .x(d => x(d[0]))
          .y(d => y(d[1]))
      );
  }, [data]);

  return <div ref={ref}></div>;
}
