let dolar = 5.6

let usdInput = document.querySelector("#usd")
let brlInput = document.querySelector("#brl")



usdInput.addEventListener("keyup", () => {
    convert("usd-to-brl")
    console.log("funcionando 1")
})

brlInput.addEventListener("keyup", () => {
    convert("brl-to-usd")
    console.log("funcionando 2")
})

function convert(type){
    if(type == "usd-to-brl"){
        let valueUI = parseFloat(usdInput.value) || 0
        brlInput.value = (valueUI * dolar).toFixed(2)
    } else if (type == "brl-to-usd"){
        let valueBI = parseFloat(brlInput.value) || 0
        usdInput.value = (valueBI / dolar).toFixed(2)
    }
}
