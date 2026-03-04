import { useState } from 'react';
import { Card, InputNumber, Button, message } from 'antd';

export default function Bai1() {
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const handleGuess = () => {
    if (guess === null) return;

    if (count >= 9) {
      message.error(`Bạn đã hết lượt! Số đúng là ${randomNumber}`);
      setGameOver(true);
      return;
    }

    if (guess < randomNumber) {
      message.warning('Bạn đoán quá thấp!');
    } else if (guess > randomNumber) {
      message.warning('Bạn đoán quá cao!');
    } else {
      message.success('Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
    }

    setCount(count + 1);
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setCount(0);
    setGameOver(false);
    setGuess(null);
  };

  return (
    <Card title="Trò chơi đoán số">
      <p>Bạn có 10 lượt để đoán số từ 1 đến 100</p>
      <InputNumber
        min={1}
        max={100}
        value={guess}
        onChange={(value) => setGuess(value)}
      />
      <Button
        type="primary"
        onClick={handleGuess}
        disabled={gameOver}
        style={{ marginLeft: 10 }}
      >
        Đoán
      </Button>

      <p>Lượt đã dùng: {count}/10</p>

      {gameOver && (
        <Button onClick={resetGame}>Chơi lại</Button>
      )}
    </Card>
  );
}