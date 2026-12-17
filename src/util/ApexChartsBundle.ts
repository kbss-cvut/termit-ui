/**
 * Slim ApexCharts bundle containing only the chart types used by this
 * application. Aliased to "apexcharts/client" (imported by react-apexcharts)
 * in vite.config.ts so that the full apexcharts bundle is not pulled in.
 */
import ApexCharts from "apexcharts/core";
// Registers: line, area, scatter, bubble, rangeArea
import "apexcharts/line";
// Registers: bar, column, barStacked, rangeBar
import "apexcharts/column";
// Registers: pie, donut, polarArea
import "apexcharts/donut";

export default ApexCharts;
