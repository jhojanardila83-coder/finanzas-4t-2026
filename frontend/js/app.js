const categoria = document.getElementById('categoria')
const gastos = document.getElementById('gastos')
fetch ('http://localhost:3000/api/categorias')  
.then(respuesta => respuesta.json())
    .then(datos =>{

    
    
    for (i=0;i < datos.length; i++){
        categoria.innerHTML += `<option>${datos[i].nombre_categoria}</option>`
    }












    })







    fetch ('http://localhost:3000/api/gastos')  
.then(respuesta => respuesta.json())
    .then(datos =>{

    
    
    for (i=0;i < datos.length; i++){
        categoria.innerHTML += `<option>${datos[i].nombre_ca}</option>`
    }












    })

