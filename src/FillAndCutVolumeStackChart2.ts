import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

const chartDom = document.getElementById('main3')!;
const fillCutVolChart2 = echarts.init(chartDom, 'dark');

const dataNet = [
  ["2024-07-02", 70],
  ["2024-07-03", 70],
  ["2024-07-04", 70],
  ["2024-07-05", 70],
  ["2024-07-06", 70],
  ["2024-07-07", 70],
  ["2024-07-08", 70],
  ["2024-07-09", 70],
  ["2024-07-10", 70],
  ["2024-07-11", 70],
  ["2024-07-12", 70],
  ["2024-07-13", 70],
  ["2024-07-14", 70],
  ["2024-07-15", 70],
  ["2024-07-16", 70],
  ["2024-07-17", 70],
  ["2024-07-18", 70],
  ["2024-07-19", 70],
  ["2024-07-20", 70],
]
const dataNetValues = (dataNet.map((item) => item[1] as number))

const dataFill = [
  ["2024-07-02", 105],
  ["2024-07-03", 105],
  ["2024-07-04", 105],
  ["2024-07-05", 105],
  ["2024-07-06", 105],
  ["2024-07-07", 105],
  ["2024-07-08", 105],
  ["2024-07-09", 105],
  ["2024-07-10", 105],
  ["2024-07-11", 105],
  ["2024-07-12", 105],
  ["2024-07-13", 105],
  ["2024-07-14", 105],
  ["2024-07-15", 105],
  ["2024-07-16", 105],
  ["2024-07-17", 105],
  ["2024-07-18", 105],
  ["2024-07-19", 105],
  ["2024-07-20", 105],
]
const dataFillValues = dataFill.map((item) => item[1] as number).map(function(item, idx){
  return item - (dataNetValues as any[])[idx]
})

const dataCut = [
  ["2024-07-02", -35],
  ["2024-07-03", -35],
  ["2024-07-04", -35],
  ["2024-07-05", -35],
  ["2024-07-06", -35],
  ["2024-07-07", -35],
  ["2024-07-08", -35],
  ["2024-07-09", -35],
  ["2024-07-10", -35],
  ["2024-07-11", -35],
  ["2024-07-12", -35],
  ["2024-07-13", -35],
  ["2024-07-14", -35],
  ["2024-07-15", -35],
  ["2024-07-16", -35],
  ["2024-07-17", -35],
  ["2024-07-18", -35],
  ["2024-07-19", -35],
  ["2024-07-20", -35],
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

const fillCutVolChartOption2 = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: [
      '実績', '実績(盛土)', '実績(切土)',
      '推定', '推定(盛土)', '推定(切土)',
      '段階', '段階(盛土)', '段階(切土)'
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
      color: 'green'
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
      name: '段階',
      type: 'bar',
      stack: 'plan',
      data: dataNetValues,
      color: 'lightgreen'
    },
    {
      name: '段階(盛土)',
      type: 'bar',
      stack: 'plan',
      data: dataFillValues,
      color: '#9BF6FF'
    },
    {
      name: '段階(切土)',
      type: 'bar',
      stack: 'plan',
      data: dataCutValues,
      color: '#FFD6A5'
    },
  ]
} as unknown as EChartsOption;

export {fillCutVolChart2, fillCutVolChartOption2}