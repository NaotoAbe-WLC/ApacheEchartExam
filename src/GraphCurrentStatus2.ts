import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

/*
  描画するデータ
  - 2024-04-01開始
  - 期間は210日(土日含む)
  - 予定の工期は200日
  - 最新実績日は2024-09-13
    - この時点で同日の計画値の90%と
  - 開始直後の実績日は2024-04-05
    - 値は上記の最新実績のものの2024-04-05時点を用いる
  - 非稼働日は土日のみとする
  - 計画は全て毎日23:59に記録(非稼働日含む)
  - 実績は9:00および23:59に記録する。ただし非稼働日は12:00に記録する。
  - 推定は全て毎日23:59に記録(非稼働日含む)
  - 目標値の最大値は10_000
*/
const ONE_DAY = 24*60*60*1000
const HALF_DAY = 12*60*60*1000

const startDate = new Date('2024-04-01T00:00')
// const startDate = new Date('2024-04-02T00:00')
console.log("startDate: %s",startDate)
const WHOLE_DAYS = 210
const PLANED_DAYS = 200
// const WHOLE_DAYS = 730
// const PLANED_DAYS = 700
// const WHOLE_DAYS = 1100
// const PLANED_DAYS = 1070
const GOAL_VALUE = 10_000
// const dateOfPlan = new Date(startDate).setHours(23, 59)
// const dateOfActual = new Date(startDate).setHours(9, 0)

const dayNumbers = Array.from({length: WHOLE_DAYS}, (_, index) => index)
const datesWithWorkingFlg = dayNumbers.map(
    (dayNumber) => {
      const curDate = new Date(startDate.getTime() + ONE_DAY * dayNumber)
      const wkday = (curDate.getDay() === 0 || curDate.getDay() === 6)?0:1
      return {0: curDate, 1: wkday} 
    } 
)
/** 計画値 */
const datesInPlanWithWorkingFlg = datesWithWorkingFlg.filter(
  (item) => item[0].getTime() <= (startDate.getTime() + ONE_DAY * PLANED_DAYS)
)
const numOfPlanedWkdays = datesInPlanWithWorkingFlg.reduce((p, c) => p + c[1], 0)
const progressOfOneday = Math.floor(GOAL_VALUE / numOfPlanedWkdays) 
const orderInPlanedWkdays: number[] = []
// reduceの副作用でcumsumの配列を作成する。
datesInPlanWithWorkingFlg.reduce((p, c) => {
  const cumsum = p + c[1]
  orderInPlanedWkdays.push(cumsum)
  return cumsum
}, 0)

const dataNet = datesInPlanWithWorkingFlg.map(
  (item, index) => {
    const value = orderInPlanedWkdays[index] * progressOfOneday
    return [
      item[0].setHours(23, 59, 0),
      value
    ] // 各日付の23:59の値を保持する。
  }
)

/** 最新実績値 */
const datesOflatestActualDataWithWorkingFlg = datesWithWorkingFlg.filter(
  (item) => item[0].getTime() <= Date.parse('2024-09-13T00:00')
)
const planedValueOnLatestActualDate = dataNet.find(
  (item) => { 
              const curDate = new Date(item[0])
              return (
                curDate.getFullYear() == 2024 && 
                curDate.getMonth() == 9 && 
                curDate.getDate() == 13
              )
            } 
)
const latestActualValue = planedValueOnLatestActualDate![1] * 0.8
const numOfActualWkdays = datesOflatestActualDataWithWorkingFlg.reduce((p, c) => p + c[1], 0)
const actualProgressOfOneday = Math.floor(latestActualValue / numOfActualWkdays) 
const orderInActualWkdays: number[] = []
// reduceの副作用でcumsumの配列を作成する。
datesOflatestActualDataWithWorkingFlg.reduce((p, c) => {
  const cumsum = p + c[1]
  orderInActualWkdays.push(cumsum)
  return cumsum
}, 0)

const dataActualEndOfEachDay = datesOflatestActualDataWithWorkingFlg.map(
  (item, index) => {
    const weight = item[1] === 1?(Math.random() * 0.1 + 0.9):1
    const value = orderInActualWkdays[index] * actualProgressOfOneday * weight
    return [
      item[1] === 1?item[0].setHours(15, 0, 0):item[0].setHours(12, 0, 0),
      value
    ] // 各日付の23:59の値を保持する。
  }
)

const dataActualMidOfEachDay = datesOflatestActualDataWithWorkingFlg.map(
  (item, index) => {
    if(item[1] === 1) {
      let value = 0
      if (index === 0) {
        value = dataActualEndOfEachDay[index][1] * 0.1 // 稼働初日の9:00
      } else {
        value = dataActualEndOfEachDay[index - 1][1] + 
                (dataActualEndOfEachDay[index][1] - dataActualEndOfEachDay[index - 1][1]) / 2
      }
      return [
        item[0].setHours(9,0,0), 
        value
      ]
    } else {
      return [0, 0] // 非稼働日の場合は一旦タイムスタンプが0の値を返す。
    }
  }
).filter((item) => item[0] !== 0) // 非稼働日を除外

const dataActual = dataActualEndOfEachDay.concat(dataActualMidOfEachDay).sort(
  (a, b) => a[0] - b[0]
)


/** 初期実績値 */
const dataActualEarlyStage = dataActual.filter(
  (item) => item[0] <= Date.parse('2024-04-05T23:59')
)

/** 最新推定値 */
const datesOfLatestPredictedDataWithWorkingFlg = datesWithWorkingFlg.filter(
  (item) => item[0].getTime() > Date.parse('2024-09-13T00:00')
)
const numOfPredictedWkdays = datesOfLatestPredictedDataWithWorkingFlg.reduce((p, c) => p + c[1], 0)
const predictedProgressOfOneday = Math.floor((GOAL_VALUE - latestActualValue) / numOfPredictedWkdays) 
const orderInPredictedWkdays: number[] = []
// reduceの副作用でcumsumの配列を作成する。
datesOfLatestPredictedDataWithWorkingFlg.reduce((p, c) => {
  const cumsum = p + c[1]
  orderInPredictedWkdays.push(cumsum)
  return cumsum
}, 0)

const dataPrediction = [dataActual[dataActual.length - 1]].concat(
  datesOfLatestPredictedDataWithWorkingFlg.map(
    (item, index) => {
      const value = orderInPredictedWkdays[index] * predictedProgressOfOneday + latestActualValue
      return [
        item[0].setHours(23, 59, 0),
        value
      ] // 各日付の23:59の値を保持する。
    }
  )
)

/** 初期推定値 */
const datesOfEarlyPredictedDataWithWorkingFlg = datesWithWorkingFlg.filter(
  (item) => item[0].getTime() >= Date.parse('2024-04-05T23:59')
)
const numOfPredictedWkdaysEarlyStage = datesOfEarlyPredictedDataWithWorkingFlg.reduce((p, c) => p + c[1], 0)
const earlyStageActualValue = dataActualEarlyStage[dataActualEarlyStage.length - 1][1]
const predictedProgressOfOnedayEarlyStage = Math.floor(
  (GOAL_VALUE - earlyStageActualValue) / numOfPredictedWkdaysEarlyStage
) 
const orderInPredictedWkdaysEarlyStage: number[] = []
// reduceの副作用でcumsumの配列を作成する。
datesOfEarlyPredictedDataWithWorkingFlg.reduce((p, c) => {
  const cumsum = p + c[1]
  orderInPredictedWkdaysEarlyStage.push(cumsum)
  return cumsum
}, 0)

const dataPredictionEarlyStage = [dataActualEarlyStage[dataActualEarlyStage.length - 1]].concat(
  datesOfEarlyPredictedDataWithWorkingFlg.map(
    (item, index) => {
      const value = orderInPredictedWkdaysEarlyStage[index] * predictedProgressOfOnedayEarlyStage +
        earlyStageActualValue
      return [
        item[0].setHours(23, 59, 0),
        value
      ] // 各日付の23:59の値を保持する。
    }
  )
)
// dataPredictionEarlyStage.push(dataActualEarlyStage[dataActualEarlyStage.length - 1])
/** 最新切土実績値 */
const dataActualCut = dataActual.map(
  (item, index) => {
    let value = 50
    if(index !== 0 && index !== 1) value = Math.random() * 20 + 90
    return [
      item[0],
      value
    ]
  }
)

/** 初期切土実績値 */
const dataActualCutEarlyStage = dataActualCut.filter(
  (item) => item[0] <= Date.parse('2024-04-05T23:59')
) 

/** 最新盛土実績値 */
const dataActualFill = dataActual.map(
  (item, index) => {
    const value = item[1] + dataActualCut[index][1]
    return [
      item[0],
      value
    ]
  }
)

/** 初期盛土実績値 */
const dataActualFillEarlyStage = dataActualFill.filter(
  (item) => item[0] <= Date.parse('2024-04-05T23:59')
) 

/**
 * formatter等
 */
const tooltipValueFormatter = (param: {seriesName: string, value: number[]}) => {
  const displayValue = param.value[1].toLocaleString(undefined, { maximumFractionDigits: 1 })
  const curDate = new Date(param.value[0])
  const year = curDate.getFullYear().toString().substring(2,).padStart(2, '0')
  const month = (curDate.getMonth() + 1).toString().padStart(2, '0')
  const d = curDate.getDate().toString().padStart(2, '0')
  const h = curDate.getHours().toString().padStart(2, '0')
  const minute = curDate.getMinutes().toString().padStart(2, '0')
  const displayTime = `${year}/${month}/${d} ${h}:${minute}`
  const content = `${param.seriesName}<br />
                    ${displayTime}<br />
                    <span style="font-weight: bold">${displayValue}</span>`
  return content
}

const latestActualDateFormatter = (param : {value: number}) => {
  const curDate = new Date(param.value)
  const year = curDate.getFullYear().toString().substring(2,).padStart(2, '0')
  const month = (curDate.getMonth() + 1).toString().padStart(2, '0')
  const d = curDate.getDate().toString().padStart(2, '0')
  const h = curDate.getHours().toString().padStart(2, '0')
  const minute = curDate.getMinutes().toString().padStart(2, '0')
  return `確認日 ${year}/${month}/${d} ${h}:${minute}`
}

const predictedCompletionDateFormatter = (param : {value: number}) => {
  const curDate = new Date(param.value)
  const year = curDate.getFullYear().toString().substring(2,).padStart(2, '0')
  const month = (curDate.getMonth() + 1).toString().padStart(2, '0')
  const d = curDate.getDate().toString().padStart(2, '0')
  return `推定達成予定日 ${year}/${month}/${d}`
}

const planedCompletiionDateFormatter = (param : {value: number}) => {
  const curDate = new Date(param.value)
  const year = curDate.getFullYear().toString().substring(2,).padStart(2, '0')
  const month = (curDate.getMonth() + 1).toString().padStart(2, '0')
  const d = curDate.getDate().toString().padStart(2, '0')
  return `計画達成予定日 ${year}/${month}/${d}`
}

const zoomHandleLabelFormatter = (value: number, valueStr: string) => {
  const curDate = new Date(value)
  const year = curDate.getFullYear().toString().substring(2,).padStart(2, '0')
  const month = (curDate.getMonth() + 1).toString().padStart(2, '0')
  const d = curDate.getDate().toString().padStart(2, '0')
  const h = curDate.getHours().toString().padStart(2, '0')
  const minute = curDate.getMinutes().toString().padStart(2, '0')
  return `${year}/${month}/${d} ${h}:${minute}`
}

const RESTORE_BUTTON_LABEL = '確認日へ戻る'

/*
  チャート描画オブジェクトの初期化
*/
const chartDom1 = document.getElementById('main1');
const wholeValChart = echarts.init(chartDom1, 'light');

const chartDom2 = document.getElementById('main2');
const netChart = echarts.init(chartDom2, 'light');

const chartDom3 = document.getElementById('main3');
const fillChart = echarts.init(chartDom3, 'light');

const chartDom4 = document.getElementById('main4');
const cutChart = echarts.init(chartDom4, 'light');

const chartDom5 = document.getElementById('main5');
const wholeValChartEarlyStage = echarts.init(chartDom5, 'light');

const chartDom6 = document.getElementById('main6');
const netChartEarlyStage = echarts.init(chartDom6, 'light');

const chartDom7 = document.getElementById('main7');
const fillChartEarlyStage = echarts.init(chartDom7, 'light');

const chartDom8 = document.getElementById('main8');
const cutChartEarlyStage = echarts.init(chartDom8, 'light');

const chartDom9 = document.getElementById('main9');
const wholeValChartTimeRangeVar = echarts.init(chartDom9, 'light');

/*
  チャート設定
*/
// ①進捗管理グラフ(盛土)
const dataActualFillMax = dataActualFill.reduce(
  (p, c) => p[1] >= c[1] ? p : c
)[1]
const fillChartSeriesNames: String[] = [
  '実績(盛土)'
]
const fillChartSeries = [
  { // 実績(盛土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    data: dataActualFill,
    lineStyle: {
      color: 'blue'
    },
    itemStyle: {
      color: 'blue' 
    },
    markLine: {
      symbol: 'none',
      silent: true,
      data: [
        {
          xAxis: '2024-09-12T15:00',
          name: "確認日",
          lineStyle: {
            color: 'orange',
            width: 2
          },
          label: {
            show: true,
            formatter: latestActualDateFormatter,
            position: 'end',
            fontSize: 10
          }
        },
      ],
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
    right: '7%',
    bottom: '8%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'time',
      boundaryGap: false,
      minInterval: HALF_DAY,
      maxInterval: ONE_DAY,
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        rotate:-90,
      },
      axisTick: {
        
      },
      minorTick: {
        show: true,
        splitNumber: 2
      },
      splitArea: {
        show: true,
      },
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      startValue: Date.parse('2024-08-29T00:00'),
      endValue:Date.parse('2024-09-13T00:00'),
      filterMode: 'none',
      labelFormatter: zoomHandleLabelFormatter,
      showDataShadow: false,
      zoomLock: false,
      top: '92%',
      height: 10,
      textStyle: {
        fontSize: 10
      }
    }
  ],
  toolbox: {
    feature: {
      restore: {
        title: RESTORE_BUTTON_LABEL
      },
    },
    right: '6%',
    top: '3%'
  },
  yAxis: [
    {
      type: 'value',
      max: Math.ceil(dataActualFillMax)
    }
  ],
  tooltip: {
    formatter: tooltipValueFormatter,
    textStyle: {
      fontSize: 12
    }
  },
  series: fillChartSeries,
  darkMode: false,
} as EChartsOption;

// ①進捗管理グラフ(盛土)(開始直後)
const dataActualFillEarlyStageMax = dataActualFillEarlyStage.reduce(
  (p, c) => p[1] >= c[1] ? p : c
)[1]

const fillChartSeriesEarlyStage = JSON.parse(JSON.stringify(fillChartSeries))
fillChartSeriesEarlyStage[0].data = dataActualFillEarlyStage
fillChartSeriesEarlyStage[0].markLine.data[0].label.formatter = latestActualDateFormatter
fillChartSeriesEarlyStage[0].markLine.data[0].xAxis = '2024-04-05T15:00'

const fillChartOptionEarlyStage = JSON.parse(JSON.stringify(fillChartOption))
fillChartOptionEarlyStage.dataZoom[0].startValue = Date.parse('2024-03-22T00:00')
fillChartOptionEarlyStage.dataZoom[0].endValue = Date.parse('2024-04-06T00:00')
fillChartOptionEarlyStage.dataZoom[0].labelFormatter = zoomHandleLabelFormatter
fillChartOptionEarlyStage.series = fillChartSeriesEarlyStage
fillChartOptionEarlyStage.yAxis[0].max = Math.ceil(dataActualFillEarlyStageMax)
fillChartOptionEarlyStage.tooltip.formatter = tooltipValueFormatter

// ②進捗管理グラフ(切土)
const dataActualCutMax = dataActualCut.reduce(
  (p, c) => p[1] >= c[1] ? p : c
)[1]
const cutChartSeriesNames: String[] = [
  '実績(切土)'
]
const cutChartSeries = [
  { // 実績(盛土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    data: dataActualCut,
    lineStyle: {
      color: 'red'
    },
    itemStyle: {
      color: 'red'
    },
    markLine: {
      symbol: 'none',
      silent: true,
      data: [
        {
          xAxis: '2024-09-12T15:00',
          name: "確認日",
          lineStyle: {
            color: 'orange',
            width: 2
          },
          label: {
            show: true,
            formatter: latestActualDateFormatter,
            position: 'end',
            fontSize: 10
          }
        },
      ],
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
    right: '7%',
    bottom: '8%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'time',
      boundaryGap: false,
      minInterval: HALF_DAY,
      maxInterval: ONE_DAY,
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        rotate:-90,
      },
      axisTick: {
        
      },
      minorTick: {
        show: true,
        splitNumber: 2
      },
      splitArea: {
        show: true,
      },
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      startValue: Date.parse('2024-08-29T00:00'),
      endValue:Date.parse('2024-09-13T00:00'),
      filterMode: 'none',
      labelFormatter: zoomHandleLabelFormatter,
      showDataShadow: false,
      zoomLock: false,
      top: '92%',
      height: 10,
      textStyle: {
        fontSize: 10
      }
    }
  ],
  toolbox: {
    feature: {
      restore: {
        title: RESTORE_BUTTON_LABEL
      },
    },
    right: '6%',
    top: '3%'
  },
  yAxis: [
    {
      type: 'value',
      max: Math.ceil(dataActualCutMax)
    }
  ],
  tooltip: {
    formatter: tooltipValueFormatter,
    textStyle: {
      fontSize: 12
    }
  },
  series: cutChartSeries
} as EChartsOption;

// ①進捗管理グラフ(切土)(開始直後)
const dataActualCutEarlyStageMax = dataActualCutEarlyStage.reduce(
  (p, c) => p[1] >= c[1] ? p : c
)[1]

const cutChartSeriesEarlyStage = JSON.parse(JSON.stringify(cutChartSeries))
cutChartSeriesEarlyStage[0].data = dataActualCutEarlyStage
cutChartSeriesEarlyStage[0].markLine.data[0].label.formatter = latestActualDateFormatter
cutChartSeriesEarlyStage[0].markLine.data[0].xAxis = '2024-04-05T15:00'

const cutChartOptionEarlyStage = JSON.parse(JSON.stringify(cutChartOption))
cutChartOptionEarlyStage.dataZoom[0].startValue = Date.parse('2024-03-22T00:00')
cutChartOptionEarlyStage.dataZoom[0].endValue = Date.parse('2024-04-06T00:00')
cutChartOptionEarlyStage.dataZoom[0].labelFormatter = zoomHandleLabelFormatter
cutChartOptionEarlyStage.tooltip.formatter = tooltipValueFormatter
cutChartOptionEarlyStage.series = cutChartSeriesEarlyStage
cutChartOptionEarlyStage.yAxis[0].max = Math.ceil(dataActualCutEarlyStageMax)

// ③進捗管理グラフ(盛土―切土)
const netChartSeriesNames: String[] = [
  '計画(盛土―切土)', '実績(盛土―切土)', '推定(盛土―切土)'
]
const netChartSeries = [
  { // 計画(盛土―切土)
    type: 'line',
    symbol: 'emptyCircle',
    showSymbol: true,
    symbolSize: 8,
    data: dataNet,
    lineStyle: {
      color: '#3ab76e',
      type: 'dotted',
      width: 4
    },
    itemStyle: {
      color: '#3ab76e',
      decal: {
        symbol: 'none'
      },
      borderWidth: 1
    },
    name: netChartSeriesNames[0],
    markLine: {
      symbol: 'none',
      silent: true,
      data: [
        {
          yAxis: GOAL_VALUE,
          name: "計画数量",
          label: {
            formatter: (param: {value: number}) => param.value.toLocaleString(),
            position: 'insideEndBottom',
            fontSize: 10
          },
          lineStyle: {
            color: '#3ab76e',
            type: 'dotted',
            width: 3
          },
        },
        {
          xAxis: '2024-10-18T23:59',
          name: "計画達成予定日",
          lineStyle: {
            color: '#3ab76e',
            type: 'dashed',
            width: 2
          },
          label: {
            show: true,
            formatter: planedCompletiionDateFormatter,
            fontSize: 10
          }
        },
      ],
    }
  },
  { // 推定(盛土―切土)
    type: 'line',
    showSymbol: true,
    symbol: 'rect',
    symbolSize: 8,
    // data: dataActualValues.concat(dataPredictedValues.filter((value) => value !== 0)),
    data: dataPrediction,
    lineStyle: {
      color: '#99b72c',
      type: 'dashed'
    },
    itemStyle: {
      color: '#99b72c',
      decal: {
        symbol: 'none'
      }
    },
    markLine: {
      symbol: 'none',
      silent: true,
      data: [
        {
          xAxis: '2024-10-27T23:59',
          name: "推定達成予定日",
          lineStyle: {
            color: '#99b72c',
            width: 2
          },
          label: {
            show: true,
            formatter: predictedCompletionDateFormatter,
            position: 'end',
            fontSize: 10
          }
        },
      ],
    },
    name: netChartSeriesNames[2]
  },
  { // 実績(盛土―切土)
    type: 'line',
    symbol: 'triangle',
    showSymbol: true,
    symbolSize: 8,
    // data: dataActualValues,
    data: dataActual,
    lineStyle: {
      color: 'green'
      // color: 'red',
    },
    itemStyle: {
      color: 'green',
      decal: {
        symbol: 'none'
      }
    },
    markLine: {
      symbol: 'none',
      silent: true,
      data: [
        {
          xAxis: '2024-09-12T15:00',
          name: "確認日",
          lineStyle: {
            color: 'orange',
            type: 'dashed',
            width: 2
          },
          label: {
            show: true,
            formatter: latestActualDateFormatter,
            fontSize: 10
          }
        },
      ],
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
    right: '7%',
    bottom: '8%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'time',
      boundaryGap: false,
      minInterval: HALF_DAY,
      maxInterval: ONE_DAY,
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        rotate:-90,
      },
      axisTick: {
        
      },
      minorTick: {
        show: true,
        splitNumber: 2
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value',
      max: GOAL_VALUE
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      startValue: Date.parse('2024-08-29T00:00'),
      endValue:Date.parse('2024-09-26T00:00'),
      filterMode: 'none',
      labelFormatter: zoomHandleLabelFormatter,
      showDataShadow: false,
      zoomLock: false,
      top: '92%',
      height: 10,
      textStyle: {
        fontSize: 10
      }
    }
  ],
  toolbox: {
    feature: {
      restore: {
        title: RESTORE_BUTTON_LABEL
      },
    },
    right: '6%',
    top: '3%'
  },
  tooltip: {
    formatter: tooltipValueFormatter,
    textStyle: {
      fontSize: 12
    }
  },
  series: netChartSeries
} as EChartsOption;

// ③進捗管理グラフ(盛土―切土)(開始直後)
const netChartSeriesEarlyStage = JSON.parse(JSON.stringify(netChartSeries))
const netChartSeriesEarlyStageActual = netChartSeriesEarlyStage.find(
  (item: EChartsOption) => item.name === netChartSeriesNames[1]
)
netChartSeriesEarlyStageActual.markLine.data[0].xAxis = '2024-04-05T15:00'
netChartSeriesEarlyStageActual.data = dataActualEarlyStage
netChartSeriesEarlyStageActual.markLine.data[0].label.formatter = latestActualDateFormatter

const netChartSeriesEarlyStagePredicted = netChartSeriesEarlyStage.find(
  (item: EChartsOption) => item.name === netChartSeriesNames[2]
)
netChartSeriesEarlyStagePredicted.data = dataPredictionEarlyStage
netChartSeriesEarlyStagePredicted.markLine.data[0].label.formatter = predictedCompletionDateFormatter

const netChartSeriesEarlyStagePlan = netChartSeriesEarlyStage.find(
  (item: EChartsOption) => item.name === netChartSeriesNames[0]
)
netChartSeriesEarlyStagePlan.markLine.data[1].label.formatter = planedCompletiionDateFormatter

const netChartOptionEarlyStage = JSON.parse(JSON.stringify(netChartOption))
netChartOptionEarlyStage.dataZoom[0].startValue = Date.parse('2024-03-22T00:00')
netChartOptionEarlyStage.dataZoom[0].endValue = Date.parse('2024-04-19T00:00')
netChartOptionEarlyStage.dataZoom[0].labelFormatter = zoomHandleLabelFormatter
netChartOptionEarlyStage.yAxis[0] = 
{
  type: 'value',
  max: 500
}
netChartOptionEarlyStage.series = netChartSeriesEarlyStage
netChartOptionEarlyStage.tooltip.formatter = tooltipValueFormatter

// ④進捗管理グラフ(盛土、切土、盛土―切土)
const fillChartBarSeries = [
  {
    name: '実績(盛土)',
    type: 'bar',
    stack: 'fill_actual',
    data: dataActualFill,
    itemStyle: {
      color: 'rgba(255,255,255, 1)',
      opacity: 0.5,
      borderWidth: 0.5,
      bordrColor:'blue',
      decal: {
        color: 'blue',
        dashArrayX: [1, 0],
        dashArrayY: [2, 1],
        rotation: Math.PI / 4,
      }
    },
    barWidth: 3
  }, 
]

const cutChartBarSeries = [
  {
    name: '実績(切土)',
    type: 'bar',
    stack: 'cut_actual',
    data: dataActualCut,
    itemStyle: {
      color: 'rgba(255,255,255, 1)',
      opacity: 0.8,
      borderWidth: 0.5,
      bordrColor:'red',
      decal: {
        color: 'red',
        dashArrayX: [1, 0],
        dashArrayY: [1, 2],
        rotation: -Math.PI / 4,
      }
    },
    barWidth: 3
  },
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
    right: '7%',
    bottom: '8%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'time',
      boundaryGap:  false,
      minInterval: HALF_DAY,
      maxInterval: ONE_DAY,
      axisLabel: {
        formatter: '{yy}/{MM}/{dd}',
        rotate:-90,
        fontSize: 10,
        padding: [0, 15, 0, 0]
      },
      axisTick: {
        
      },
      minorTick: {
        show: true,
        splitNumber: 2
      },
      splitArea: {
        show: true,
      },
    }
  ],
  yAxis: [
    {
      type: 'value',
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      startValue: Date.parse('2024-08-29T00:00'),
      endValue:Date.parse('2024-09-26T00:00'),
      filterMode: 'none',
      labelFormatter: zoomHandleLabelFormatter,
      showDataShadow: false,
      zoomLock: false,
      top: '92%',
      // brushStyle: {
      //   opacity: 0
      // },
      height: 10,
      textStyle: {
        fontSize: 10
      }
    }
  ],
  toolbox: {
    feature: {
      restore: {
        title: RESTORE_BUTTON_LABEL
      },
    },
    right: '6%',
    top: '3%'
  },
  tooltip: {
    formatter: tooltipValueFormatter,
    textStyle: {
      fontSize: 12
    }
  },
  series: [fillChartBarSeries, cutChartBarSeries, netChartSeries].flat(),
  aria: {
    enabled: true,
    decal: {
      show: true
    }
  }
} as EChartsOption;

// ④進捗管理グラフ(盛土、切土、盛土―切土)(開始直後)
const fillChartBarSeriesEarlyStage = JSON.parse(JSON.stringify(fillChartBarSeries))
fillChartBarSeriesEarlyStage[0].data = dataActualFillEarlyStage

const cutChartBarSeriesEarlyStage = JSON.parse(JSON.stringify(cutChartBarSeries))
cutChartBarSeriesEarlyStage[0].data = dataActualCutEarlyStage

const wholeValChartOptionEarlyStage = JSON.parse(JSON.stringify(wholeValChartOption))
wholeValChartOptionEarlyStage.series = [
  fillChartBarSeriesEarlyStage, 
  cutChartBarSeriesEarlyStage, 
  netChartSeriesEarlyStage
].flat()
wholeValChartOptionEarlyStage.yAxis[0] = 
{
  type: 'value',
  max: 500
},
wholeValChartOptionEarlyStage.dataZoom[0].startValue = Date.parse('2024-03-22T00:00')
wholeValChartOptionEarlyStage.dataZoom[0].endValue = Date.parse('2024-04-19T00:00')
wholeValChartOptionEarlyStage.dataZoom[0].labelFormatter = zoomHandleLabelFormatter
wholeValChartOptionEarlyStage.tooltip.formatter = tooltipValueFormatter

// ④進捗管理グラフ(盛土、切土、盛土―切土)(開始直後)
// const fillChartBarSeriesEarlyStage = JSON.parse(JSON.stringify(fillChartBarSeries))
// fillChartBarSeriesEarlyStage[0].data = dataActualFillEarlyStage

// const cutChartBarSeriesEarlyStage = JSON.parse(JSON.stringify(cutChartBarSeries))
// cutChartBarSeriesEarlyStage[0].data = dataActualCutEarlyStage

const wholeValChartOptionTimeRangeVar = JSON.parse(JSON.stringify(wholeValChartOption))
wholeValChartOptionTimeRangeVar.series = [
  fillChartBarSeries, 
  cutChartBarSeries, 
  netChartSeries
].flat()
// wholeValChartOptionEarlyStage.yAxis[0] = 
// {
//   type: 'value',
//   max: 500
// },
wholeValChartOptionTimeRangeVar.dataZoom[0].startValue = Date.parse('2024-08-08T00:00')
wholeValChartOptionTimeRangeVar.dataZoom[0].endValue = Date.parse('2024-10-17T23:59')
wholeValChartOptionTimeRangeVar.dataZoom[0].labelFormatter = zoomHandleLabelFormatter
wholeValChartOptionTimeRangeVar.tooltip.formatter = tooltipValueFormatter
wholeValChartOptionTimeRangeVar.xAxis[0].minInterval = ONE_DAY * 7
wholeValChartOptionTimeRangeVar.xAxis[0].maxInterval = ONE_DAY * 365
wholeValChartOptionTimeRangeVar.xAxis[0].minorTick.show = false

export {
  fillChart,
  fillChartOption,
  cutChart,
  cutChartOption,
  netChart,
  netChartOption,
  wholeValChart,
  wholeValChartOption,
  wholeValChartEarlyStage, 
  wholeValChartOptionEarlyStage,
  netChartEarlyStage,
  netChartOptionEarlyStage,
  fillChartEarlyStage,
  fillChartOptionEarlyStage,
  cutChartEarlyStage,
  cutChartOptionEarlyStage,
  wholeValChartTimeRangeVar,
  wholeValChartOptionTimeRangeVar
}