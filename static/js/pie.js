var chartDom_pie = document.getElementById('pie');
var myChart_pie = echarts.init(chartDom_pie);
 
// 配置项
option_pie = {
    title: {
        text: '口味销量占比饼图',
        left: 'center',
        textStyle: {
            color: 'white',
            fontSize: 14,
            fontWeight: 'bold'
        }
    },
    series: [
        {
            name: '',
            type: 'pie',
            radius: ['20%', '40%'],
            center: ['50%', '50%'],
            data: [],
            label: {
                formatter: '{b}\n数量: {c}\n占比: {d}%'
            },
            tooltip: {}
        }
    ]
};
 
// ajax获取路由数据
$.ajax({
    url: "data/pie.json",
    success: function(data) {
        option_pie.series[0].data = data;
        myChart_pie.setOption(option_pie);
    },
    error: function (xhr, type, errorThrown) {
      alert('数据获取失败：'+ errorThrown)
    }
});