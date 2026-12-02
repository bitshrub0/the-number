function updateText() {
    document.getElementById("number").innerText = `${data.number.toFixed(data.precision)}`
    if (data.numMod < 0.25) {
        let jokeVal = jokes[ranInt(jokes.length)] // jokes!
        let jokeVal2 = jokes[ranInt2(jokes.length)] // more jokes!
        document.getElementById("joke1").innerText = `The Number: ${jokeVal}`
        document.getElementById("joke2").innerText = `${jokeVal2}`
    }
}
