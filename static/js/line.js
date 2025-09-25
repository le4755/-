// 折线图初始化
var chartDom_line = document.getElementById('line');
var myChart_line = echarts.init(chartDom_line);

// 配置项
option_line = {
    title: {
        text: '销量趋势',
        left: 'center',
        textStyle: {
            color: 'white',
            fontSize: 14,
            fontWeight: 'bold'
        }
    },
    tooltip: {},
    xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
        type: 'line',
        data: [150, 230, 224, 218, 136, 147, 260, 200, 190, 180, 210, 250],
        smooth: true,
        lineStyle: {
            color: '#91cc75'
        }
    }]
};

// ajax获取路由数据
$.ajax({
     url: "data/line.json",
    success: function(data) {
        option_line.xAxis.data = data.months;
        option_line.series[0].data = data.values;
        myChart_line.setOption(option_line);
    },
    error: function (xhr, type, errorThrown) {
        alert('数据获取失败：' + errorThrown)
    }
});
