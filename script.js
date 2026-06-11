const buttonDecrementElement = document.querySelector('#button-decrement')
const spanElement =  document.querySelector('span')
const buttonIncrementElement = document.querySelector('#button-increment')

let value = 0
const setValue = (newValue) => {
    value = newValue
    spanElement.textContent = newValue
}
setValue(0)
buttonDecrementElement.addEventListener('click',()=> {
    setValue(value - 1)
})

buttonIncrementElement.addEventListener('click',()=> {
    setValue(value + 1)
})