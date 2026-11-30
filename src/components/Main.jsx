import { useState } from "react"
import DiceButton from "./Button"
import GameSet from "./GameSet"
import { nanoid } from "nanoid";
import Confetti from "react-confetti"

export default function Main() {

    const [dice, setDice] = useState(() => generateAllNewDice())

    function generateAllNewDice() {
        return new Array(10)
                    .fill(1)
                    .map(item => ({
                            value: Math.ceil(Math.random() * 6),
                            isHeld: false,
                            id: nanoid()
                        })
    )} 

    function hold(id) {
        setDice(prevState => prevState.map(item => 
            item.id === id ? 
            {...item, isHeld: !item.isHeld} 
            : item
        ))
    }

    function roll() {
        setDice(oldDice => oldDice.map(item => 
            item.isHeld == true ? 
            item
            : {...item, value: Math.ceil(Math.random() * 6)}
        ))
    }

    const getDie = dice.map(item => {
        return <DiceButton 
                    key={item.id} 
                    value={item.value} 
                    held={item.isHeld}
                    toggle={() => hold(item.id)}
                />
    })
    

    const chkVal = 
        new Set(dice.map(item => item.value)).size === 1 &&
        new Set(dice.map(item => item.isHeld)).size === 1

    
    function newGame() {
        setDice(generateAllNewDice())
    }

    return (
        <main>
            {chkVal && <Confetti />}
            <section className={chkVal ? "won" : "playing"}>
                <GameSet />
            </section>
            <section>
                <h1>Tenzies</h1>
                <p>
                    Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
                </p>
            </section>
            <section className="dice-container">
                {getDie}
            </section>
            <section className="rollbtn-container">
                <button onClick={!chkVal ? roll : newGame}>
                    {chkVal ? "New Game" : "Roll"  }
                </button>
            </section>
        </main>
    )
}