import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

//チャート秒がオブジェクトの初期化

const chartDom1 = document.getElementById('main');
const fillChart = echarts.init(chartDom1, 'light');

const chartDom2 = document.getElementById('main2');
const cutChart = echarts.init(chartDom2);

const chartDom3 = document.getElementById('main3');
const netChart = echarts.init(chartDom3);

const chartDom4 = document.getElementById('main4');
const wholeValChart = echarts.init(chartDom4);

// const chartDom5 = document.getElementById('main5');
// const stackBarChart = echarts.init(chartDom5, 'dark');


// 描画するデータ
const dataNet = [
  ["2024-07-02T23:59", 10],
  ["2024-07-03T23:59", 20],
  ["2024-07-04T23:59", 30],
  ["2024-07-05T23:59", 40],
  ["2024-07-06T23:59", 40],
  ["2024-07-07T23:59", 40],
  ["2024-07-08T23:59", 50],
  ["2024-07-09T23:59", 60],
  ["2024-07-10T23:59", 70],
  ["2024-07-11T23:59", 80],
  ["2024-07-12T23:59", 90],
  ["2024-07-13T23:59", 90],
  ["2024-07-14T23:59", 90],
  ["2024-07-15T23:59", 100],
  ["2024-07-16T23:59", 100],
  ["2024-07-17T23:59", 100],
  ["2024-07-18T23:59", 100],
  ["2024-07-19T23:59", 100],
  ["2024-07-20T23:59", 100],
]
const dataNetValues:Number[] = (dataNet.map((item) => item[1] as number))
const dataNetDT = dataNet.map(item => [Date.parse(item[0] as string), item[1]])

const labelPositionDT = []
const tickPositionDT = []

const oldestTimestamp = (dataNetDT.reduce((p,c,i) => p[0] < c[0]?p:c))[0] as number
const oldestDate = new Date()
oldestDate.setTime(oldestTimestamp)
oldestDate.setHours(0)
oldestDate.setMinutes(0)
oldestDate.setSeconds(0)
oldestDate.setMilliseconds(0)

const latestTimeStamp = (dataNetDT.reduce((p,c,i) => p[0] > c[0]?p:c))[0] as number

const oneDay = 24*60*60*1000
for (let time = Date.parse('2024-07-02T00:00'); time < Date.parse('2024-07-30T00:00'); time += oneDay) {
  labelPositionDT.push(time)
}

const halfDay = 12*60*60*1000
for (let time = Date.parse('2024-07-02T00:00'); time < Date.parse('2024-07-30T00:00'); time += halfDay) {
  tickPositionDT.push(time)
}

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
const dataFillValuesForLine = dataFill.map((item) => item[1] as number)
const dataFillValuesForStack = dataFill.map((item) => item[1] as number).map(function(item, idx){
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
const dataCutValues = dataCut.map((item) => -1 * (item[1] as number)) // 切土の数値も正として扱うため正負を反転する。

const dataActual = [
  ["2024-07-02T09:00", 8],
  ["2024-07-02T15:00", 10],
  ["2024-07-03T09:00", 12],
  ["2024-07-03T15:00", 15],
  ["2024-07-04T09:00", 20],
  ["2024-07-04T15:00", 32],
  ["2024-07-05T09:00", 34],
  ["2024-07-05T15:00", 38],
  ["2024-07-06T12:00", 38],
  ["2024-07-07T12:00", 38],
  ["2024-07-08T09:00", 41],
  ["2024-07-08T15:00", 45],
  ["2024-07-09T09:00", 48],
  ["2024-07-09T15:00", 52],
  ["2024-07-10T09:00", 55],
  ["2024-07-10T15:00", 59],
  ["2024-07-11T09:00", 62],
  ["2024-07-11T15:00", 66],
  ["2024-07-12T09:00", 69],
  ["2024-07-12T15:00", 73],
  ["2024-07-13T12:00", 73],
  ["2024-07-14T12:00", 73],
  ["2024-07-15T09:00", 76],
  ["2024-07-15T15:00", 80],
]
const dataActualValues:Number[] = dataActual.map((item) => item[1] as number) 
const dataActualDT = dataActual.map((item) => [Date.parse(item[0] as string), item[1] as number])

const dataActualFill = [
  ["2024-07-02T09:00", 10],
  ["2024-07-02T15:00", 15],
  ["2024-07-03T09:00", 23],
  ["2024-07-03T15:00", 30],
  ["2024-07-04T09:00", 38],
  ["2024-07-04T15:00", 47],
  ["2024-07-05T09:00", 55],
  ["2024-07-05T15:00", 63],
  ["2024-07-06T12:00", 63],
  ["2024-07-07T15:00", 63],
  ["2024-07-08T09:00", 70],
  ["2024-07-08T15:00", 77],
  ["2024-07-09T09:00", 82],
  ["2024-07-09T15:00", 87],
  ["2024-07-10T09:00", 90],
  ["2024-07-10T15:00", 94],
  ["2024-07-11T09:00", 102],
  ["2024-07-11T15:00", 111],
  ["2024-07-12T09:00", 117],
  ["2024-07-12T15:00", 123],
  ["2024-07-13T12:00", 123],
  ["2024-07-14T12:00", 123],
  ["2024-07-15T09:00", 129],
  ["2024-07-15T15:00", 135],
]
const dataActualFillValuesForLine = dataActualFill.map((item) => item[1])
const dataActualFillValuesForStack = dataActualFill.map((item) => item[1]).map(function(item, idx){
  return item as any - (dataActualValues as any[])[idx]
})
const dataActualFillDT = dataActualFill.map(item => [Date.parse(item[0] as string), item[1]])

const dataActualCut = [
  ["2024-07-02T09:00", -2],
  ["2024-07-02T15:00", -5],
  ["2024-07-03T09:00", -7],
  ["2024-07-03T15:00", -10],
  ["2024-07-04T09:00", -12],
  ["2024-07-04T15:00", -15],
  ["2024-07-05T09:00", -20],
  ["2024-07-05T15:00", -25],
  ["2024-07-06T12:00", -25],
  ["2024-07-07T12:00", -25],
  ["2024-07-08T09:00", -28],
  ["2024-07-08T15:00", -28],
  ["2024-07-09T09:00", -29],
  ["2024-07-09T15:00", -31],
  ["2024-07-10T09:00", -34],
  ["2024-07-10T15:00", -34],
  ["2024-07-11T09:00", -37],
  ["2024-07-11T15:00", -37],
  ["2024-07-12T09:00", -40],
  ["2024-07-12T15:00", -40],
  ["2024-07-13T12:00", -40],
  ["2024-07-14T12:00", -40],
  ["2024-07-15T09:00", -43],
  ["2024-07-15T15:00", -43],
]
const dataActualCutValues: Number[] = dataActualCut.map((item) => -1 * (item[1] as number))
const dataActualCutDT = dataActualCut.map(item => [Date.parse(item[0] as string), -1 * (item[1] as number)])

const dataPrediction = [
  ["2024-07-02T23:59", 0],
  ["2024-07-03T23:59", 0],
  ["2024-07-04T23:59", 0],
  ["2024-07-05T23:59", 0],
  ["2024-07-06T23:59", 0],
  ["2024-07-07T23:59", 0],
  ["2024-07-08T23:59", 0],
  ["2024-07-09T23:59", 0],
  ["2024-07-10T23:59", 0],
  ["2024-07-11T23:59", 0],
  ["2024-07-12T23:59", 0],
  ["2024-07-13T23:59", 0],
  ["2024-07-14T23:59", 0],
  ["2024-07-15T23:59", 0],
  ["2024-07-16T23:59", 80],
  ["2024-07-17T23:59", 80],
  ["2024-07-18T23:59", 87],
  ["2024-07-19T23:59", 94],
  ["2024-07-20T23:59", 100],
]
const dataPredictedValues: Number[] = dataPrediction.map((item) => item[1] as number)
const dataPredictedDT = dataPrediction.map((item) => [Date.parse(item[0] as string), item[1] as number])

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
  ["2024-07-18", 140],
  ["2024-07-19", 145],
  ["2024-07-20", 150],
]
const dataPredictedFillValuesForLine = dataPredictionFill.map((item) => item[1])
const dataPredictedFillValuesForStack = dataPredictionFill.map((item) => item[1]).map(function(item, idx){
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
  ["2024-07-16", -43],
  ["2024-07-17", -43],
  ["2024-07-18", -46],
  ["2024-07-19", -49],
  ["2024-07-20", -50],
]
const dataPredictedCutValues = dataPredictionCut.map((item) => -1 * (item[1] as number))

const dataIndex = dataNet.map((item) => item[0])
const dataIndexDT = dataNet.map((item) => Date.parse(item[0] as string))

/*
  チャート設定
*/

// ①進捗管理グラフ(盛土)
const fillChartSeriesNames: String[] = [
  '実績(盛土)'
]
const fillChartSeries = [
  // { // 計画(盛土)
  //   type: 'line',
  //   showSymbol: true,
  //   symbolSize: 8,
  //   data: dataFillValuesForLine,
  //   lineStyle: {
  //     color: '#9BF6FF'
  //   },
  //   name: fillChartSeriesNames[0],
  //   // markLine: {
  //   //   data: [
  //   //     {
  //   //       yAxis: 150,
  //   //       name: "計画数量",
  //   //     },
  //   //   ],
  //   //   lineStyle: {
  //   //     color: '#9BF6FF'
  //   //   }
  //   // }
  // },
  // { // 推定(盛土)
  //   type: 'line',
  //   showSymbol: true,
  //   symbolSize: 8,
  //   data: dataActualFillValuesForLine.concat(dataPredictedFillValuesForLine.filter((value) => value !== 0)),
  //   lineStyle: {
  //     color: 'blue',
  //     type: 'dashed'
  //   },
  //   name: fillChartSeriesNames[2]
  // },
  { // 実績(盛土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    data: dataActualFillDT,
    lineStyle: {
      color: 'blue'
    },
    itemStyle: {
      color: 'blue' 
    },
    name: fillChartSeriesNames[0]
  }
]
const fillChartOption = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: fillChartSeriesNames,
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
      type: 'time',
      boundaryGap: false, 
      min: Date.parse('2024-07-02T00:00'), 
      max: Date.parse('2024-07-16T00:00'),
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        customValues: labelPositionDT,
        rotate:-90,
      },
      axisTick: {
        customValues: tickPositionDT
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: fillChartSeries,
  darkMode: false,
} as EChartsOption;

// ②進捗管理グラフ(切土)
const cutChartSeriesNames: String[] = [
  '実績(切土)'
]
const cutChartSeries = [
  // { // 計画(切土)
  //   type: 'line',
  //   showSymbol: true,
  //   symbolSize: 8,
  //   data: dataCutValues,
  //   lineStyle: {
  //     color: '#FFD6A5'
  //   },
  //   name: cutChartSeriesNames[0],
  //   markLine: {
  //     data: [
  //       {
  //         yAxis: -50,
  //         name: "計画数量",
  //       },
  //     ],
  //     lineStyle: {
  //       color: '#FFD6A5'
  //     }
  //   }
  // },
  // { // 推定(切土)
  //   type: 'line',
  //   showSymbol: true,
  //   symbolSize: 8,
  //   data: dataActualCutValues.concat(dataPredictedCutValues.filter((value) => value !== 0)),
  //   lineStyle: {
  //     color: 'orange',
  //     type: 'dashed'
  //   },
  //   name: cutChartSeriesNames[2]
  // },
  { // 実績(盛土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    data: dataActualCutDT,
    lineStyle: {
      color: 'orange'
    },
    itemStyle: {
      color: 'orange'
    },
    name: cutChartSeriesNames[0]
  }
]
const cutChartOption = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: cutChartSeriesNames,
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
      type: 'time',
      boundaryGap: false, 
      min: Date.parse('2024-07-02T00:00'), 
      max: Date.parse('2024-07-16T00:00'),
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        customValues: labelPositionDT,
        rotate:-90,
      },
      axisTick: {
        customValues: tickPositionDT
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: cutChartSeries
} as EChartsOption;

// ③進捗管理グラフ(盛土―切土)
const netChartSeriesNames: String[] = [
  '計画(盛土―切土)', '実績(盛土―切土)', '推定(盛土―切土)'
]
const netChartSeries = [
  { // 計画(盛土―切土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    data: dataNetDT,
    lineStyle: {
      color: 'lightgreen'
      // color: 'magenta'
    },
    itemStyle: {
      color: 'lightgreen'
      // color: 'magenta'
    },
    name: netChartSeriesNames[0],
    markLine: {
      data: [
        {
          yAxis: 100,
          name: "計画数量",
        },
      ],
      lineStyle: {
        color: 'lightgreen'
        // color: 'magenta'
      },
    }
  },
  { // 推定(盛土―切土)
    type: 'line',
    showSymbol: true,
    symbol: 'triangle',
    symbolSize: 8,
    // data: dataActualValues.concat(dataPredictedValues.filter((value) => value !== 0)),
    data: dataActualDT.concat(dataPredictedDT.filter((item) => item[1] !== 0)),
    lineStyle: {
      color: 'green',
      // color: 'red',
      type: 'dashed'
    },
    itemStyle: {
      color: 'green'
      // color: 'red'
    },
    name: netChartSeriesNames[2]
  },
  { // 実績(盛土―切土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    // data: dataActualValues,
    data: dataActualDT,
    lineStyle: {
      color: 'green'
      // color: 'red',
    },
    itemStyle: {
      color: 'green'
      // color: 'red'
    },
    name: netChartSeriesNames[1]
  }
]
const netChartOption = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: netChartSeriesNames,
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
      // data: dataIndexDT,
      type: 'time',
      boundaryGap: false, 
      min: Date.parse('2024-07-02T00:00'), 
      max: Date.parse('2024-07-30T00:00'),
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        customValues: labelPositionDT,
        rotate:-90,
      },
      axisTick: {
        customValues: tickPositionDT
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: netChartSeries
} as EChartsOption;

// ④進捗管理グラフ(盛土、切土、盛土―切土)
const fillChartBarSeries = [
  {
    name: '実績(盛土)',
    type: 'bar',
    stack: 'fill_actual',
    data: dataActualFillDT,
    itemStyle: {
      color: 'blue',
      opacity: 0.5
    },
    barWidth: 3
  }, 
  // {
  //   name: '推定(盛土)',
  //   type: 'bar',
  //   stack: 'fill_actual',
  //   data: dataPredictedFillValuesForLine,
  //   itemStyle: {
  //     borderType: 'solid',
  //     borderWidth: 2,
  //     borderColor: '#fff'
  //   },
  //   color: 'blue'
  // },
  // {
  //   name: '計画(盛土)',
  //   type: 'bar',
  //   stack: 'fill_plan',
  //   data: dataFillValuesForLine,
  //   color: '#9BF6FF',
  //   // markLine: {
  //   //   data: [
  //   //     {
  //   //       yAxis: 150,
  //   //       name: "計画数量",
  //   //     },
  //   //   ],
  //   //   lineStyle: {
  //   //     color: '#9BF6FF'
  //   //   }
  //   // }
  // },
]

const cutChartBarSeries = [
  {
    name: '実績(切土)',
    type: 'bar',
    stack: 'cut_actual',
    data: dataActualCutDT,
    itemStyle: {
      color: 'orange',
      opacity: 0.5
    },
    barWidth: 3
  },
  // {
  //   name: '推定(切土)',
  //   type: 'bar',
  //   stack: 'cut_actual',
  //   data: dataPredictedCutValues,
  //   itemStyle: {
  //     borderType: 'sold',
  //     borderWidth: 2,
  //     borderColor: '#fff'
  //   },
  //   color: 'orange'
  // }, 
  // {
  //   name: '計画(切土)',
  //   type: 'bar',
  //   stack: 'cut_plan',
  //   data: dataCutValues,
  //   color: '#FFD6A5',
  //   markLine: {
  //     data: [
  //       {
  //         yAxis: -50,
  //         name: "計画数量",
  //       },
  //     ],
  //     lineStyle: {
  //       color: '#FFD6A5'
  //     }
  //   }
  // },
]

const wholeValChartOption = {
  legend: {
    orient: 'horizontal',
    left: 20,
    top: 10,
    data: fillChartSeriesNames.concat(cutChartSeriesNames).concat(netChartSeriesNames),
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
      // data: dataIndexDT,
      type: 'time',
      boundaryGap: false, 
      min: Date.parse('2024-07-02T00:00'), 
      max: Date.parse('2024-07-30T00:00'),
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        customValues: labelPositionDT,
        rotate:-90,
      },
      axisTick: {
        customValues: tickPositionDT
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: [fillChartBarSeries, cutChartBarSeries, netChartSeries].flat()
} as EChartsOption;

// const stackBarChartOption = {
//   legend: {
//     orient: 'horizontal',
//     left: 20,
//     top: 3,
//     data: [
//       '実績(盛土―切土)', '実績(盛土)', '実績(切土)',
//       '推定(盛土―切土)', '推定(盛土)', '推定(切土)',
//       '計画(盛土―切土)', '計画(盛土)', '計画(切土)'
//     ],
//     show: true
//   },
//   grid: {
//     left: '3%',
//     right: '4%',
//     bottom: '3%',
//     containLabel: true
//   },
//   xAxis: [
//     {
//       data: dataIndex
//     }
//   ],
//   yAxis: [
//     {
//       type: 'value'
//     }
//   ],
//   series: [
//     {
//       name: '実績(盛土―切土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataActualValues,
//       color: 'green',
//     },
//     {
//       name: '実績(盛土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataActualFillValuesForStack,
//       color: 'blue'
//     },
//     {
//       name: '実績(切土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataActualCutValues,
//       color: 'orange'
//     },
//     {
//       name: '推定(盛土―切土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataPredictedValues,
//       itemStyle: {
//         borderType: 'solid',
//         borderWidth: 2,
//         borderColor: '#fff'
//       },
//       color: 'green'
//     },
//     {
//       name: '推定(盛土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataPredictedFillValuesForStack,
//       itemStyle: {
//         borderType: 'solid',
//         borderWidth: 2,
//         borderColor: '#fff'
//       },
//       color: 'blue'
//     },
//     {
//       name: '推定(切土)',
//       type: 'bar',
//       stack: 'actual',
//       data: dataPredictedCutValues,
//       itemStyle: {
//         borderType: 'sold',
//         borderWidth: 2,
//         borderColor: '#fff'
//       },
//       color: 'orange'
//     },
//     {
//       name: '計画(盛土―切土)',
//       type: 'bar',
//       stack: 'plan',
//       data: dataNetValues,
//       color: 'lightgreen',
//       markLine: {
//         data: [
//           {
//             yAxis: 100,
//             name: "計画数量",
//           },
//         ],
//         lineStyle: {
//           color: 'lightgreen'
//         }
//       }
//     },
//     {
//       name: '計画(盛土)',
//       type: 'bar',
//       stack: 'plan',
//       data: dataFillValuesForStack,
//       color: '#9BF6FF',
//       markLine: {
//         data: [
//           {
//             yAxis: 150,
//             name: "計画数量",
//           },
//         ],
//         lineStyle: {
//           color: '#9BF6FF'
//         }
//       }
//     },
//     {
//       name: '計画(切土)',
//       type: 'bar',
//       stack: 'plan',
//       data: dataCutValues,
//       color: '#FFD6A5',
//       markLine: {
//         data: [
//           {
//             yAxis: -50,
//             name: "計画数量",
//           },
//         ],
//         lineStyle: {
//           color: '#FFD6A5'
//         }
//       }
//     },
//   ]
// } as EChartsOption;

export {
  fillChart,
  fillChartOption,
  cutChart,
  cutChartOption,
  netChart,
  netChartOption,
  wholeValChart,
  wholeValChartOption,
  // stackBarChart,
  // stackBarChartOption
}