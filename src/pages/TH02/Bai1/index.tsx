import {useState} from 'react';
import {Button,Card,Table} from 'antd';

const choices = ['Búa','Kéo','Bao'];

const Bai1 = () => {
    const[history,setHistory] = useState<any[]>([]);
    const[result,setResult] = useState('');

    const playGame = (playerChoice: string) =>  {
        const computerChoice = choices[Math.floor(Math.random()*3)];

        let gameResult ='';

        if(playerChoice === computerChoice){
            gameResult = 'Hoà';
        }else if(
            (playerChoice === 'Búa' && computerChoice === 'Kéo') ||
            (playerChoice === 'Kéo' && computerChoice === 'Bao') ||
            (playerChoice === 'Bao' && computerChoice === 'Búa') 

        ){
            gameResult ='Thắng';

        } else {
            gameResult = 'Thua';
        }

        setResult(`Bạn : ${playerChoice} - Máy : ${computerChoice} -> ${gameResult}`);

        const newHistory = {
            key: Date.now(),
            player : playerChoice,
            computer : computerChoice,
            result : gameResult,
            time : new Date().toLocaleTimeString(),
        }

        setHistory([newHistory, ...history]);

        
    }

    const columns = [
        {title : 'Bạn' , dataIndex : 'player'},
        {title : 'Máy', dataIndex : 'computer'},
        {title : 'Kết quả', dataIndex : 'result'},
        {title : 'Thời gian', dataIndex : 'time'},
    ];

    return (
        <div style ={{padding : 20}}>
            <Card title = 'Trò chơi Oẳn tù tì'>
                <Button 
                    type = 'primary'
                    onClick={()=> playGame('Búa')}
                    style={{marginRight : 10}}
                >
                    Búa

                </Button>
                <Button 
                    type = 'primary'
                    onClick={()=> playGame('Kéo')}
                    style={{marginRight : 10}}
                >
                    Kéo

                </Button>
                <Button 
                    type = 'primary'
                    onClick={()=> playGame('Bao')}
                    style={{marginRight : 10}}
                >
                    Bao

                </Button>
                <h3 style={{marginTop : 20}}>{result}</h3>
                <Table
                    columns={columns}
                    dataSource={history}
                    style={{marginTop : 20}}
                />

            </Card>
        </div>
    )
}

export default Bai1;
