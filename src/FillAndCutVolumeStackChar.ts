import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

const chartDom = document.getElementById('main2')!;
const fillCutVolChart = echarts.init(chartDom, 'dark');

const dataNet = [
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
  ["2024-07-16", 100],
  ["2024-07-17", 100],
  ["2024-07-18", 100],
  ["2024-07-19", 100],
  ["2024-07-20", 100],
]
const dataNetValues:Number[] = (dataNet.map((item) => item[1] as number))

const dataFill = [
  ["2024-07-02", 15],
  ["2024-07-03", 30],
  ["2024-07-04", 45],
  ["2024-07-05", 60],
  ["2024-07-06", 75],
  ["2024-07-07", 75],
  ["2024-07-08", 75],
  ["2024-07-09", 90],
  ["2024-07-10", 105],
  ["2024-07-11", 120],
  ["2024-07-12", 135],
  ["2024-07-13", 135],
  ["2024-07-14", 135],
  ["2024-07-15", 150],
  ["2024-07-16", 150],
  ["2024-07-17", 150],
  ["2024-07-18", 150],
  ["2024-07-19", 150],
  ["2024-07-20", 150],
] 
const dataFillValues = dataFill.map((item) => item[1] as number).map(function(item, idx){
  return item - (dataNetValues as any[])[idx]
})

const dataCut = [
  ["2024-07-02", -5],
  ["2024-07-03", -10],
  ["2024-07-04", -15],
  ["2024-07-05", -20],
  ["2024-07-06", -25],
  ["2024-07-07", -25],
  ["2024-07-08", -25],
  ["2024-07-09", -30],
  ["2024-07-10", -35],
  ["2024-07-11", -40],
  ["2024-07-12", -45],
  ["2024-07-13", -45],
  ["2024-07-14", -45],
  ["2024-07-15", -50],
  ["2024-07-16", -50],
  ["2024-07-17", -50],
  ["2024-07-18", -50],
  ["2024-07-19", -50],
  ["2024-07-20", -50],
]
const dataCutValues = dataCut.map((item) => item[1])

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
const dataActualValues:Number[] = dataActual.map((item) => item[1] as number) 

const dataActualFill = [
  ["2024-07-02", 15],
  ["2024-07-03", 30],
  ["2024-07-04", 47],
  ["2024-07-05", 63],
  ["2024-07-06", 63],
  ["2024-07-07", 63],
  ["2024-07-08", 77],
  ["2024-07-09", 87],
  ["2024-07-10", 94],
  ["2024-07-11", 111],
  ["2024-07-12", 123],
  ["2024-07-13", 123],
  ["2024-07-14", 123],
  ["2024-07-15", 135],
]
const dataActualFillValues = dataActualFill.map((item) => item[1]).map(function(item, idx){
  return item as any - (dataActualValues as any[])[idx]
})

const dataActualCut = [
  ["2024-07-02", -5],
  ["2024-07-03", -15],
  ["2024-07-04", -15],
  ["2024-07-05", -25],
  ["2024-07-06", -25],
  ["2024-07-07", -25],
  ["2024-07-08", -32],
  ["2024-07-09", -35],
  ["2024-07-10", -35],
  ["2024-07-11", -45],
  ["2024-07-12", -50],
  ["2024-07-13", -50],
  ["2024-07-14", -50],
  ["2024-07-15", -55],
]
const dataActualCutValues: Number[] = dataActualCut.map((item) => item[1] as number)

const dataPrediction = [
  ["2024-07-02", 0],
  ["2024-07-03", 0],
  ["2024-07-04", 0],
  ["2024-07-05", 0],
  ["2024-07-06", 0],
  ["2024-07-07", 0],
  ["2024-07-08", 0],
  ["2024-07-09", 0],
  ["2024-07-10", 0],
  ["2024-07-11", 0],
  ["2024-07-12", 0],
  ["2024-07-13", 0],
  ["2024-07-14", 0],
  ["2024-07-15", 0],
  ["2024-07-16", 80],
  ["2024-07-17", 80],
  ["2024-07-18", 87],
  ["2024-07-19", 94],
  ["2024-07-20", 100],
]
const dataPredictedValues = dataPrediction.map((item) => item[1])

const dataPredictionFill = [
  ["2024-07-02", 0],
  ["2024-07-03", 0],
  ["2024-07-04", 0],
  ["2024-07-05", 0],
  ["2024-07-06", 0],
  ["2024-07-07", 0],
  ["2024-07-08", 0],
  ["2024-07-09", 0],
  ["2024-07-10", 0],
  ["2024-07-11", 0],
  ["2024-07-12", 0],
  ["2024-07-13", 0],
  ["2024-07-14", 0],
  ["2024-07-15", 0],
  ["2024-07-16", 135],
  ["2024-07-17", 135],
  ["2024-07-18", 137],
  ["2024-07-19", 144],
  ["2024-07-20", 150],
]
const dataPredictedFillValues = dataPredictionFill.map((item) => item[1]).map(function(item, idx){
  return item as any - (dataPredictedValues as any[])[idx]
})

const dataPredictionCut = [
  ["2024-07-02", 0],
  ["2024-07-03", 0],
  ["2024-07-04", 0],
  ["2024-07-05", 0],
  ["2024-07-06", 0],
  ["2024-07-07", 0],
  ["2024-07-08", 0],
  ["2024-07-09", 0],
  ["2024-07-10", 0],
  ["2024-07-11", 0],
  ["2024-07-12", 0],
  ["2024-07-13", 0],
  ["2024-07-14", 0],
  ["2024-07-15", 0],
  ["2024-07-16", -55],
  ["2024-07-17", -55],
  ["2024-07-18", -50],
  ["2024-07-19", -50],
  ["2024-07-20", -50],
]
const dataPredictedCutValues = dataPredictionCut.map((item) => item[1])

const dataIndex = dataNet.map((item) => item[0])

const fillCutVolChartOption = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: [
      '実績', '実績(盛土)', '実績(切土)',
      '推定', '推定(盛土)', '推定(切土)',
      '計画', '計画(盛土)', '計画(切土)'
    ],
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
      name: '実績',
      type: 'bar',
      stack: 'actual',
      data: dataActualValues,
      color: 'green',
    },
    {
      name: '実績(盛土)',
      type: 'bar',
      stack: 'actual',
      data: dataActualFillValues,
      color: 'blue'
    },
    {
      name: '実績(切土)',
      type: 'bar',
      stack: 'actual',
      data: dataActualCutValues,
      color: 'orange'
    },
    {
      name: '推定',
      type: 'bar',
      stack: 'actual',
      data: dataPredictedValues,
      itemStyle: {
        borderType: 'dashed',
        borderWidth: 1,
        borderColor: '#fff'
      },
      color: 'green'
    },
    {
      name: '推定(盛土)',
      type: 'bar',
      stack: 'actual',
      data: dataPredictedFillValues,
      itemStyle: {
        borderType: 'dashed',
        borderWidth: 1,
        borderColor: '#fff'
      },
      color: 'blue'
    },
    {
      name: '推定(切土)',
      type: 'bar',
      stack: 'actual',
      data: dataPredictedCutValues,
      itemStyle: {
        borderType: 'dashed',
        borderWidth: 1,
        borderColor: '#fff'
      },
      color: 'orange'
    },
    {
      name: '計画',
      type: 'bar',
      stack: 'plan',
      data: dataNetValues,
      color: 'lightgreen'
    },
    {
      name: '計画(盛土)',
      type: 'bar',
      stack: 'plan',
      data: dataFillValues,
      color: '#9BF6FF'
    },
    {
      name: '計画(切土)',
      type: 'bar',
      stack: 'plan',
      data: dataCutValues,
      color: '#FFD6A5'
    },
  ]
} as unknown as EChartsOption;

export {fillCutVolChart, fillCutVolChartOption}