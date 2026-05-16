function mudarElemento(elemento){

    const symbol = document.getElementById("symbol");
    const title = document.getElementById("title");
    const description = document.getElementById("description");


    if(elemento == "Conhecimento"){

        symbol.innerHTML = "<img src='imagens/conhecimento.png'>";

        title.innerHTML = "CONHECIMENTO";

        description.innerHTML =
        "Entidades de Conhecimento manipulam a percepção e distorcem memórias.";

    }


    if(elemento == "Morte"){

        symbol.innerHTML = "<img src='imagens/morte.png'>";

        title.innerHTML = "MORTE";

        description.innerHTML =
        "Entidades de Morte distorcem o tempo.";

    }


    if(elemento == "Sangue"){

        symbol.innerHTML = "<img src='imagens/sangue.png'>";

        title.innerHTML = "SANGUE";

        description.innerHTML =
        "Entidades de Sangue agem através da violência.";

    }


    if(elemento == "Energia"){

        symbol.innerHTML = "<img src='imagens/energia.png'>";

        title.innerHTML = "ENERGIA";

        description.innerHTML =
        "Entidades de Energia causam o caos.";

    }

}