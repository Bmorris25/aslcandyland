const positions = [ 
        //round 1
        { left: '8.5%', top: '76%', transform: 'rotate(120deg)' },
        {left: '11.25%', top: '71.25%', transform: 'rotate(50deg)'},
        {left: '15%', top: '68.5%', transform: 'rotate(70deg)'},
        {left: '19%', top: '67.5%', transform: 'rotate(85deg)'},
        {left: '23%', top: '67.5%', transform: 'rotate(95deg)'},
        {left: '27%', top: '68.25%', transform: 'rotate(100deg)'},
        //round 2
        {left: '31%', top: '70.25%', transform: 'rotate(115deg)'},
        {left: '34.5%', top: '74%', transform: 'rotate(135deg)'},
        {left: '37.5%', top: '78.25%', transform: 'rotate(140deg)'},
        {left: '40.5%', top: '82.75%', transform: 'rotate(125deg)'},
        {left: '44.25%', top: '85.5%', transform: 'rotate(108deg)'},
        {left: '48.5%', top: '86.5%', transform: 'rotate(95deg)'},
        //round 3
        {left: '52.75%', top: '86.25%', transform: 'rotate(85deg)'},
        {left: '56.75%', top: '84.5%', transform: 'rotate(70deg)'},
        {left: '60.25%', top: '80.25%', transform: 'rotate(30deg)'},
        {left: '61%', top: '74%', transform: 'rotate(10deg)'},
        {left: '61.5%', top: '68%', transform: 'rotate(20deg)'},
        {left: '64.25%', top: '63%', transform: 'rotate(50deg)'},
        //round 4
        {left: '68.25%', top: '60.5%', transform: 'rotate(75deg)'},
        {left: '72.5%', top: '59.5%', transform: 'rotate(90deg)'},
        {left: '76.75%', top: '60%', transform: 'rotate(95deg)'},
        {left: '81%', top: '60.90%', transform: 'rotate(95deg)'},
        {left: '85%', top: '61%', transform: 'rotate(85deg)'},
        {left: '89%', top: '60%', transform: 'rotate(70deg)'},
        //round 5
        {left: '92.25%', top: '55.5%', transform: 'rotate(30deg)'},
        {left: '93%', top: '49%', transform: 'rotate(-10deg)'},
        {left: '91%', top: '43%', transform: 'rotate(-50deg)'},
        {left: '87.5%', top: '39.5%', transform: 'rotate(-65deg)'},
        {left: '83.5%', top: '37.5%', transform: 'rotate(-80deg)'},
        {left: '79.5%', top: '37%', transform: 'rotate(-90deg)'},
        //round 6
        {left: '75.25%', top: '37.75%', transform: 'rotate(-105deg)'},
        {left: '71.5%', top: '40%', transform: 'rotate(-115deg)'},
        {left: '68%', top: '43%', transform: 'rotate(-125deg)'},
        {left: '64.75%', top: '47%', transform: 'rotate(-125deg)'},
        {left: '61.25%', top: '50%', transform: 'rotate(-120deg)'},
        {left: '57.5%', top: '52.25%', transform: 'rotate(-105deg)'},
        //round 7
        {left: '53.5%', top: '53%', transform: 'rotate(-95deg)'},
        {left: '49.5%', top: '53%', transform: 'rotate(-85deg)'},
        {left: '45.5%', top: '52.25%', transform: 'rotate(-75deg)'},
        {left: '41.75%', top: '50.25%', transform: 'rotate(-65deg)'},
        {left: '38%', top: '47.25%', transform: 'rotate(-55deg)'},
        {left: '34.75%', top: '43.75%', transform: 'rotate(-55deg)'},
        //round 8
        {left: '31.25%', top: '40.5%', transform: 'rotate(-65deg)'},
        {left: '27.25%', top: '39%', transform: 'rotate(-85deg)'},
        {left: '23%', top: '39%', transform: 'rotate(-95deg)'},
        {left: '19%', top: '40%', transform: 'rotate(-105deg)'},
        {left: '15%', top: '41.25%', transform: 'rotate(-100deg)'},
        {left: '10.75%', top: '41.5%', transform: 'rotate(-80deg)'},
        //round 9
        {left: '6.75%', top: '39.5%', transform: 'rotate(-50deg)'},
        {left: '4.25%', top: '34%', transform: 'rotate(0deg)'},
        {left: '6.5%', top: '27.75%', transform: 'rotate(40deg)'},
        {left: '11%', top: '25%', transform: 'rotate(85deg)'},
        {left: '15%', top: '24.5%', transform: 'rotate(90deg)'},
        {left: '19%', top: '24.75%', transform: 'rotate(95deg)'},
        //round 10
        {left: '23%', top: '25%', transform: 'rotate(90deg)'},
        {left: '27%', top: '24%', transform: 'rotate(75deg)'},
        {left: '30.75%', top: '21%', transform: 'rotate(60deg)'},
        {left: '34.25%', top: '17.75%', transform: 'rotate(60deg)'},
        {left: '37.75%', top: '15%', transform: 'rotate(65deg)'},
        {left: '41.5%', top: '13%', transform: 'rotate(75deg)'},
        //round 11
        {left: '45.5%', top: '12%', transform: 'rotate(90deg)'},
        {left: '49.5%', top: '12.25%', transform: 'rotate(95deg)'},
        {left: '53.5%', top: '13.5%', transform: 'rotate(105deg)'},
        {left: '57.25%', top: '16.75%', transform: 'rotate(125deg)'},
        {left: '60.25%', top: '21%', transform: 'rotate(135deg)'},
        {left: '63.5%', top: '25%', transform: 'rotate(125deg)'},
        //round 12
        {left: '67.5%', top: '27.75%', transform: 'rotate(105deg)'},
        {left: '71.5%', top: '29%', transform: 'rotate(95deg)'},
        {left: '75.5%', top: '29%', transform: 'rotate(85deg)'},
        {left: '79.5%', top: '28.25%', transform: 'rotate(80deg)'},
        {left: '83.5%', top: '26.75%', transform: 'rotate(70deg)'},
        {left: '87.25%', top: '23.25%', transform: 'rotate(50deg)'},
        
    ];

export default positions;