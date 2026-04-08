$(document).ready(function () {

    // Pegando os elementos
    const $select     = $("#selectRaca");
    const $img        = $("#fotoCachorro");
    const $nomeRaca   = $("#nomeRaca");
    const $btnNova    = $("#btnNovaFoto");

    // Quando o usuário escolhe uma raça
    $select.on("change", function () {
        let raca = $(this).val().trim();

        if (!raca) return;

        // Atualiza o nome da raça no card
        $nomeRaca.text(raca.charAt(0).toUpperCase() + raca.slice(1));

        // Habilita o botão de nova foto
        $btnNova.prop("disabled", false);

        // Carrega a primeira imagem
        carregarFoto(raca);
    });

    // Botão para carregar outra foto da mesma raça
    $btnNova.on("click", function () {
        let raca = $select.val();
        if (raca) carregarFoto(raca);
    });

    // Função que faz a requisição na API
    function carregarFoto(raca) {
        $img.css("opacity", "0.5");   // efeito de loading

        $.getJSON(`https://dog.ceo/api/breed/${raca}/images/random`)
            .done(function (resposta) {
                if (resposta.status === "success") {
                    $img.attr("src", resposta.message);
                } else {
                    alert("Erro ao carregar a imagem.");
                }
            })
            .fail(function () {
                alert("Não foi possível conectar com a API.\nVerifique se a raça existe.");
            })
            .always(function () {
                $img.css("opacity", "1");
            });
    }

});