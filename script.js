
    let citas = [];
    let fechaSeleccionada = "";


$(document).ready(function(){
    
    AOS.init();

    /* $('#hora').select2({
        placeholder: "Seleccione hora "
    }) */

    $('#tipoServicio').select2({
        placeholder: "Seleccione el tipo de servicio"
    });

});

   


$('#formReserva').submit(function(e){
  e.preventDefault();
  
  let nombre = $('#nombre').val();
  let fechaHora = $('#fecha').val();
  let tipoServicio = $('#tipoServicio').val();

if(nombre === "" || fechaHora === "" || tipoServicio === ""){
    Swal.fire({
        icon: "error",
        title: 'Campos vacios',
        text: 'Debe completar todos los campos'
    });
    return;
}

 let fecha = fechaHora.split(" ")[0];
    let hora = fechaHora.split(" ")[1].slice(0,5);

   citas.push({
    nombre: nombre,
    fecha: fecha,
     hora: hora,
    tipoServicio: tipoServicio

    });

     mostrarCitas();

guardarDatos(nombre, fechaHora, tipoServicio);

});


flatpickr("#fecha", {
    enableTime: true,
    dateFormat: "Y-m-d H:i",
    minDate: "today",

    disable: [
        function(date) {

            let fecha = date.toISOString().split("T")[0];
            let hora = date.getHours().toString().padStart(2, '0') + ":00";

            
             return citas.some(function(cita) {
                return cita.fecha === fecha && cita.hora === hora;
            });
        }
    ],


    onChange: function(selectedDates, dateStr) {

        if (selectedDates.length === 0) return;

        fechaSeleccionada = dateStr;

        document.getElementById("seleccion").innerText =
            "Seleccionaste: " + dateStr;
    }
});



/* MOSTRAR LAS CITAS EN LA TABLA */

function mostrarCitas(){
    let tabla = document.getElementById("cuerpoTabla");
    tabla.innerHTML = "";

    citas.forEach(function(cita, index){
        let fila = `
        <tr>
        <td>${cita.nombre}</td>
        <td>${cita.fecha} ${cita.hora}</td>
        <td>${cita.tipoServicio}</td>
        
         <td>
     <button onclick="eliminarCita(${index})">Eliminar</button>
                </td>

                 </tr>
        `;

        tabla.innerHTML += fila;
    })
}


function eliminarCita(index) {
    citas.splice(index, 1);
    mostrarCitas();
}



function guardarDatos(nombre, fechaHora, tipoServicio){
    $.ajax({
        url: 'https://jsonplaceholder.typicode.com/posts',
        type: 'POST',
        data:{
            nombre: nombre,
            fecha: fechaHora,
            tipoServicio: tipoServicio

        },

        success: function (respuesta){
            Swal.fire({
                icon: 'success',
                title:'Registro exitoso',
                text: 'Consulte sus citas reservadas en nuestra app'
            });
        }
    });


}



