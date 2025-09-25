// 地图初始化
var chartDom_map = document.getElementById('map');
var myChart_map = echarts.init(chartDom_map);

// 配置项
option_map = {
    title: {
        text: '全国销量分布',
        left: 'center',
        textStyle: {
            color: 'white',
            fontSize: 14,
            fontWeight: 'bold'
        }
    },
    tooltip: {},
    visualMap: {
        min: 0,
        max: 500,
        left: 'left',
        bottom: 'bottom',
        text: ['高', '低'],
        calculable: true
    },
    series: [{
        name: '销量',
        type: 'map',
        mapType: 'china',
        roam: true,
        itemStyle: {
            areaColor: '#f3f3f3',
            borderColor: '#fff'
        },
        emphasis: {
            areaColor: '#5470c6'
        },
        data: [
            { name: '北京', value: 120 },
            { name: '上海', value: 200 },
            { name: '广东', value: 150 },
            { name: '浙江', value: 80 },
            { name: '江苏', value: 70 },
            { name: '四川', value: 110 },
            { name: '湖南', value: 130 }
        ]
    }]
};

// ajax获取路由数据
$.ajax({
     url: "data/map.json",
    success: function(data) {
        option_map.series[0].data = data;
        myChart_map.setOption(option_map);
    },
    error: function (xhr, type, errorThrown) {
        alert('数据获取失败：' + errorThrown)
    }
});
