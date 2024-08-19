import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

const chartDom = document.getElementById('main')!;
const netVolChart = echarts.init(chartDom, 'dark');

const data = [
  ["2024-07-02", 10],
  ["2024-07-03", 20],
  ["2024-07-04", 30],
  ["2024-07-05", 40],
  ["2024-07-06", 40],
  ["2024-07-07", 40],
  ["2024-07-08", 50],
  ["2024-07-09", 60],
  ["2024-07-10", 70],
  ["2024-07-11", 80],
  ["2024-07-12", 90],
  ["2024-07-13", 90],
  ["2024-07-14", 90],
  ["2024-07-15", 100],
]

const dataValues = data.map((item) => item[1])

const dataActual = [
  ["2024-07-02", 10],
  ["2024-07-03", 15],
  ["2024-07-04", 32],
  ["2024-07-05", 38],
  ["2024-07-06", 38],
  ["2024-07-07", 38],
  ["2024-07-08", 45],
  ["2024-07-09", 52],
  ["2024-07-10", 59],
  ["2024-07-11", 66],
  ["2024-07-12", 73],
  ["2024-07-13", 73],
  ["2024-07-14", 73],
  ["2024-07-15", 80],
]

const dataActualValues = dataActual.map((item) => item[1])

const dataPrediction = [
  ["2024-07-02", 10],
  ["2024-07-03", 15],
  ["2024-07-04", 32],
  ["2024-07-05", 38],
  ["2024-07-06", 38],
  ["2024-07-07", 38],
  ["2024-07-08", 45],
  ["2024-07-09", 52],
  ["2024-07-10", 59],
  ["2024-07-11", 66],
  ["2024-07-12", 73],
  ["2024-07-13", 73],
  ["2024-07-14", 73],
  ["2024-07-15", 80],
  ["2024-07-16", 80],
  ["2024-07-17", 80],
  ["2024-07-18", 87],
  ["2024-07-19", 94],
  ["2024-07-20", 100],
]

const dataPreditedValues = dataPrediction.map((item) => item[1])
const dataIndex = dataPrediction.map((item) => item[0])

const netVolChartOption = {
  legend: {
    orient: 'vertical',
    right: 10,
    top: 'center',
    data: ['計画', '実績・推定'],
    show: true
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: [
    {
      data: dataIndex
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: [
    {
      type: 'line',
      showSymbol: true,
      data: dataValues,
      lineStyle: {
        color: 'lightgreen'
      },
      name: '計画',
      markLine: {
        data: [
          {
            yAxis: 100,
            name: "計画数量"
          }
        ]
      }
    },
    {
      type: 'line',
      showSymbol: true,
      data: dataPreditedValues,
      lineStyle: {
        color: 'green',
        type: 'dashed'
      },
      name: '実績・推定'
    },
    {
      type: 'line',
      showSymbol: true,
      data: dataActualValues,
      lineStyle: {
        color: 'green'
      }
    }
  ]
} as EChartsOption;

export {netVolChart, netVolChartOption}