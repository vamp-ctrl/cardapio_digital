const tamanhosPizza = [
{nome:"GG", preco:80, sabores:3},
{nome:"G", preco:70, sabores:3},
{nome:"M", preco:60, sabores:2},
{nome:"P", preco:50, sabores:2}
]

const bordas = [
{nome:"Sem borda", preco:0},
{nome:"Mussarela", preco:19},
{nome:"Catupiry", preco:19},
{nome:"Catupiry e Cheddar", preco:20},
{nome:"Mussarela com bacon", preco:21},
{nome:"Requeijão com bacon", preco:21},
{nome:"Chocolate com amendoim", preco:23}
]

const bebidas = [
{nome:"Não quero bebida", preco:0},
{nome:"Coca-Cola 2L", preco:15},
{nome:"Coca-Cola 1L", preco:10},
{nome:"Coca-Cola 600ml", preco:8},
{nome:"Coca-Cola Zero 600ml", preco:8},
{nome:"Pepsi 1L", preco:10},
{nome:"Guaraná Antarctica", preco:10}

]

const acompanhamentosGratis = [

"Coco ralado",
"Canudo waffle",
"Uva",
"Ninho",
"Oreo",
"Flocos de arroz",
"Granulado de chocolate",
"Manga",
"Cobertura de chocolate",
"Calda de morango",
"Bis branco",
"Bis",
"Calda de caramelo",
"Calda de menta",
"Mucilon",
"Banana",
"Paçoca",
"Granola",
"Leite condensado",
"Maçã",
"Jujuba",
"Amendoim",
"Doce de leite",
"Marshmallow",
"Chantilly",
"Cereais"

]

const acompanhamentosComAcrescimo = [

{nome:"Morango", preco:4},
{nome:"Cereja", preco:3},
{nome:"Kiwi", preco:4},
{nome:"Nutella", preco:4},
{nome:"Ovomaltine", preco:3},
{nome:"Creme de cupuaçu", preco:3}

]

const adicionaisExtras = [

{nome:"Coco ralado", preco:3},
{nome:"Canudo waffle", preco:3},
{nome:"Uva", preco:3},
{nome:"Ninho", preco:3},
{nome:"Oreo", preco:3},
{nome:"Granulado", preco:3},
{nome:"Manga", preco:3},
{nome:"Cobertura chocolate", preco:3},
{nome:"Calda morango", preco:3},
{nome:"Creme de leite Ninho", preco:3},
{nome:"Bis branco", preco:3},
{nome:"Bis", preco:3},
{nome:"Calda caramelo", preco:3},
{nome:"Calda menta", preco:3},
{nome:"Mucilon", preco:3},
{nome:"Cereja", preco:3},
{nome:"Banana", preco:3},
{nome:"Granola", preco:3},
{nome:"Leite condensado", preco:3},
{nome:"Maçã", preco:3},
{nome:"Jujuba", preco:3},
{nome:"Mamão", preco:3},
{nome:"Cobertura limão", preco:3},
{nome:"Ovomaltine", preco:3},
{nome:"Amendoim", preco:3},
{nome:"Creme de cupuaçu", preco:3},
{nome:"Doce de leite", preco:3},
{nome:"Marshmallow", preco:3},
{nome:"Chantilly", preco:3},
{nome:"Cereais", preco:3},

{nome:"Morango", preco:4},
{nome:"Kiwi", preco:4},
{nome:"Nutella", preco:4}

]

const saboresPizza = [

{nome:"2 Queijos", descricao:"Molho de tomate, queijo mussarela, requeijão cremoso e orégano", preco:0},
{nome:"3 Queijos", descricao:"Molho de tomate, queijo mussarela, requeijão cremoso, provolone e orégano", preco:0},
{nome:"4 Queijos", descricao:"Molho de tomate, queijo mussarela, queijo provolone, queijo parmesão, requeijão cremoso, azeitona e orégano", preco:0},

{nome:"A Bolonhesa", descricao:"Molho de tomate, queijo mussarela, carne moída, presunto e orégano", preco:0},
{nome:"A Bolonhesa Cremosa", descricao:"Molho de tomate, queijo mussarela, carne moída, tomate, cebola, pimentão, creme de leite e orégano", preco:4},
{nome:"A Bolonhesa Especial", descricao:"Molho de tomate, queijo mussarela, carne moída, presunto, tomate, cebola, pimentão e orégano", preco:0},

{nome:"Alho e Óleo", descricao:"Molho de tomate, queijo mussarela, alho crocante e orégano", preco:0},

{nome:"Americana", descricao:"Molho de tomate, queijo mussarela, bacon, ovo, azeitona e orégano", preco:0},

{nome:"Atum", descricao:"Molho de tomate, queijo mussarela, atum tradicional e orégano", preco:0},

{nome:"Bacon", descricao:"Molho de tomate, queijo mussarela, bacon e orégano", preco:0},
{nome:"Bacon Acebolado", descricao:"Molho de tomate, queijo mussarela, bacon, cebola, azeitona e orégano", preco:0},
{nome:"Bacon e Alho", descricao:"Molho de tomate, queijo mussarela, alho crocante, bacon e orégano", preco:0},

{nome:"Baiana", descricao:"Molho de tomate, queijo mussarela, calabresa moída, ovo, pimenta calabresa, cebola e orégano", preco:0},
{nome:"Baiana Especial", descricao:"Molho de tomate, queijo mussarela, calabresa, bacon, pimentão, tomate picado, cebola, pimenta calabresa e orégano", preco:0},
{nome:"Baiana Quente", descricao:"Molho de tomate, queijo mussarela, calabresa moída, ovo, pimenta calabresa, pimenta gota, cebola e orégano", preco:0},

{nome:"Banana com Canela", descricao:"Queijo mussarela, banana, leite condensado e canela", preco:0},
{nome:"Beijinho", descricao:"Queijo mussarela, leite condensado e coco ralado", preco:0},

{nome:"Brasileira", descricao:"Molho de tomate, queijo mussarela, bacon, cebola, tomate em rodelas e orégano", preco:0},

{nome:"Brócolis Especial", descricao:"Molho de tomate, queijo mussarela, brócolis, manjericão, cebola, pimenta calabresa e orégano", preco:0},
{nome:"Brócolis com Alho", descricao:"Molho de tomate, queijo mussarela, alho crocante, brócolis, cebola, orégano e azeitona", preco:0},
{nome:"Brócolis com Bacon", descricao:"Molho de tomate, queijo mussarela, brócolis, bacon, cebola e orégano", preco:0},

{nome:"Caipira", descricao:"Molho de tomate, queijo mussarela, frango desfiado, milho, requeijão cremoso, tomate em rodelas e orégano", preco:0},

{nome:"Calabresa", descricao:"Molho de tomate, queijo mussarela, calabresa e orégano", preco:0},
{nome:"Calabresa Acebolada", descricao:"Molho de tomate, queijo mussarela, calabresa, cebola e orégano", preco:0},
{nome:"Calabresa Cremosa", descricao:"Molho de tomate, queijo mussarela, calabresa, requeijão cremoso, cebola, azeitona e orégano", preco:0},

{nome:"Carne Seca", descricao:"Molho de tomate, queijo mussarela, carne seca, requeijão cremoso e orégano", preco:10},
{nome:"Carne Seca com Banana", descricao:"Molho de tomate, queijo mussarela, carne seca, banana, requeijão cremoso e orégano", preco:10},

{nome:"Cereja", descricao:"Queijo mussarela, ganache de chocolate, chocolate ao leite e cereja", preco:0},

{nome:"Champion", descricao:"Molho de tomate, queijo mussarela, champignon, bacon, requeijão cremoso e orégano", preco:0},

{nome:"Chefe da Casa", descricao:"Molho de tomate, queijo mussarela, presunto, frango desfiado, rodelas de tomate, requeijão cremoso, cebola, azeitona e orégano", preco:0},

{nome:"Costela", descricao:"Molho de tomate, queijo mussarela, costela desfiada e requeijão cremoso e orégano", preco:4},
{nome:"Costela do Chef", descricao:"Molho de tomate, queijo mussarela, costela desfiada, queijo coalho, cebola e orégano", preco:8},
{nome:"Costela Especial", descricao:"Molho de tomate, queijo mussarela, costela desfiada, alho frito, pimentão, tomate cereja e orégano", preco:8},

{nome:"Frango com Requeijão", descricao:"Molho de tomate, queijo mussarela, requeijão cremoso, frango desfiado, azeitona e orégano", preco:0},

{nome:"Gaúcha", descricao:"Molho de tomate, queijo mussarela, linguiça refogada, pimenta biquinho, tomate cereja e orégano", preco:0},
{nome:"Gaúcha Especial", descricao:"Molho de tomate, queijo mussarela, linguiça refogada, queijo coalho, pimenta biquinho, tomate cereja e orégano", preco:0},

{nome:"Italiana", descricao:"Molho de tomate, queijo mussarela, queijo parmesão, tomate em rodelas, azeitona e orégano", preco:0},

{nome:"Lombinho", descricao:"Molho de tomate, queijo mussarela, lombinho, cebola, catupiry, azeitona e orégano", preco:0},
{nome:"Lombinho com Abacaxi", descricao:"Molho de tomate, queijo mussarela, lombinho, abacaxi, catupiry e orégano", preco:0},
{nome:"Lombinho Cremoso", descricao:"Molho de tomate, queijo mussarela, queijo parmesão, lombinho, catupiry, rodelas de tomate, cebola e orégano", preco:0},

{nome:"Madre", descricao:"Molho de tomate, queijo mussarela, palmito, bacon e orégano", preco:0},
{nome:"Mama Celeste", descricao:"Molho de tomate, queijo mussarela, lombinho, champignon, catupiry e orégano", preco:0},

{nome:"Margherita", descricao:"Molho de tomate, queijo mussarela, manjericão e orégano", preco:0},
{nome:"Margherita Especial", descricao:"Molho de tomate, queijo mussarela, manjericão, tomate em rodelas, queijo parmesão e orégano", preco:0},

{nome:"Mexicana", descricao:"Molho de tomate, queijo mussarela, calabresa ralada, pimentão, cebola, pimenta calabresa, azeitona, pimenta biquinho e orégano", preco:0},
{nome:"Mexicana Especial", descricao:"Molho de tomate, queijo mussarela, presunto, requeijão cremoso, pimentão, cebola, pimenta calabresa, pimenta biquinho, pimenta gota e orégano", preco:4},

{nome:"Mineira", descricao:"Molho de tomate, queijo mussarela, requeijão cremoso, milho e orégano", preco:0},

{nome:"Mista", descricao:"Molho de tomate, queijo mussarela, bacon, milho, calabresa, presunto e orégano", preco:0},

{nome:"Moda da Casa", descricao:"Molho de tomate, milho verde, tomate em rodelas, queijo mussarela, presunto, bacon, calabresa, frango desfiado, palmito e orégano", preco:0},

{nome:"Morango", descricao:"Queijo mussarela, ganache de chocolate e morango fatiado", preco:15},

{nome:"Mussarela", descricao:"Molho de tomate, queijo mussarela, tomate em rodelas e orégano", preco:0},

{nome:"Palmito", descricao:"Molho de tomate, queijo mussarela, rodelas de tomate, palmito, azeitona e orégano", preco:0},
{nome:"Palmito Prime", descricao:"Molho de tomate, queijo mussarela, palmito, catupiry, rodelas de tomate, cebola e orégano", preco:0},

{nome:"Paçoca", descricao:"Queijo mussarela, leite condensado, banana e paçoca", preco:0},
{nome:"Paçoca com Amendoim", descricao:"Queijo mussarela, paçoca e amendoim", preco:0},

{nome:"Pepperoni", descricao:"Molho de tomate, queijo mussarela, pepperoni, azeitona roxa e orégano", preco:8},

{nome:"Pimentão", descricao:"Molho de tomate, queijo mussarela, ovo, pimentão, cebola, tomate em rodelas e orégano", preco:0},

{nome:"Portuguesa", descricao:"Molho de tomate, queijo mussarela, presunto, ovo, cebola, tomate em rodelas, azeitona e orégano", preco:0},
{nome:"Portuguesa Especial", descricao:"Molho de tomate, queijo mussarela, presunto, ovo, cebola, tomate em rodelas, pimentão, requeijão cremoso, azeitona e orégano", preco:0},

{nome:"Prestígio", descricao:"Queijo mussarela, ganache de chocolate, chocolate ao leite e coco ralado", preco:0},

{nome:"Presunto", descricao:"Molho de tomate, queijo mussarela, presunto, rodelas de tomate, cebola, azeitona e orégano", preco:0},

{nome:"Provençal", descricao:"Molho de tomate, queijo mussarela, bacon, cebola, alho frito e orégano", preco:0},

{nome:"Romeu e Julieta", descricao:"Queijo mussarela e goiabada", preco:0},

{nome:"Rúcula", descricao:"Molho de tomate, queijo mussarela, rúcula, tomate em rodelas e orégano", preco:0},
{nome:"Rúcula com Bacon", descricao:"Molho de tomate, queijo mussarela, rúcula, bacon, parmesão e orégano", preco:0},
{nome:"Rúcula Especial", descricao:"Molho de tomate, queijo mussarela, rúcula, tomate em rodelas, presunto, queijo parmesão e orégano", preco:0},
{nome:"Rúcula Light", descricao:"Molho de tomate, queijo mussarela, rúcula, manjericão, tomate em rodelas e orégano", preco:0},

{nome:"Tomate Cereja", descricao:"Molho de tomate, queijo mussarela, tomate cereja e manjericão", preco:0},

{nome:"Tropical", descricao:"Molho de tomate, queijo mussarela, frango desfiado, milho, palmito, ovos e orégano", preco:0},

{nome:"Vegetariana", descricao:"Molho de tomate, queijo mussarela, milho verde, pimentão, tomate em rodelas, palmito e orégano", preco:0},

{nome:"Vovó", descricao:"Molho de tomate, queijo mussarela, frango, presunto, milho e requeijão", preco:0}

]