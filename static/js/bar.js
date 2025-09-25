// 柱状图初始化
var chartDom_bar = document.getElementById('bar');
var myChart_bar = echarts.init(chartDom_bar);

// 配置项
option_bar = {
    title: {
        text: '各地区销量对比',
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
        data: ['华北', '华东', '华南', '华中', '西南', '西北', '东北']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
        type: 'bar',
        data: [120, 200, 150, 80, 70, 110, 130],
        itemStyle: {
            color: '#5470c6'
        }
    }]
};

// ajax获取路由数据
$.ajax({
     url: "data/bar.json",
    success: function(data) {
        option_bar.xAxis.data = data.categories;
        option_bar.series[0].data = data.series;
        myChart_bar.setOption(option_bar);
    },
    error: function (xhr, type, errorThrown) {
        alert('数据获取失败：' + errorThrown)
    }
});
