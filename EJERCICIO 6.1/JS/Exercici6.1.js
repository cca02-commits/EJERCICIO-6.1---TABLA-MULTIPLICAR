function Calcular(){

    let num1 = document.getElementById("numero1").value;

    const contenedor = document.getElementById("output");
    contenedor.innerHTML = "";
    


for (let i = 0; i <=10; i++) {
  contenedor.innerHTML += `${num1} x ${i} = ${num1 * i}<br>` ;
}

}