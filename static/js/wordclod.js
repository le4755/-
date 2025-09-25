const chartDom_wordcloud = document.getElementById('wordcloud');
const myChart_wordcloud = echarts.init(chartDom_wordcloud);
 
// 配置项
option_wordcloud = {
    title: {
        text: '城市线下网点词云图',
        left: 'center',
        textStyle: {
            color: 'white',
            fontSize: 14,
            fontWeight: 'bold'
        }
    },
    series: [
        {
            type: 'wordCloud',
            data: [],
            shape: 'circle',
            sizeRange: [5, 15],
            rotationRange: [-90, 90],
            rotationStep: 45,
            textStyle: {
                fontFamily: 'sans - serif',
                normal: {
                    color: function (params) {
                        return 'rgb(' + [
                            Math.round(Math.random() * 255),
                            Math.round(Math.random() * 255),
                            Math.round(255 - params.value*2.5),
                            Math.round(Math.random() * 255),
                            255,
                            255
                        ].join(',') + ')';
                    }
                }
            }
        }
    ]
};
 
// ajax获取路由数据
$.ajax({
    url: "data/wordcloud.json",
    success: function(data) {
        option_wordcloud.series[0].data = data;
        myChart_wordcloud.setOption(option_wordcloud);
    },
    error: function (xhr, type, errorThrown) {
      alert('数据获取失败：'+ errorThrown)
    }
});