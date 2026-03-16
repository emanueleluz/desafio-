$(document).ready(function(){

    $("#btnMensagem").click(function(){

        $.get("http://localhost:3000/mensagem", function(data){

            $("#resultado").hide().html(data.mensagem).fadeIn();

        });

    });

    $("#btnHora").click(function(){

        $.get("http://localhost:3000/hora", function(data){

            $("#resultado").hide().html("Hora atual: " + data.hora).slideDown();

        });

    });

    $("#btnData").click(function(){

        $.get("http://localhost:3000/data", function(data){

            $("#resultado").hide().html("Data atual: " + data.data).fadeIn();

        });

    });

});