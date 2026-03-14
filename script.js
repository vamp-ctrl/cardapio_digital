let carrinhoPizzaria = JSON.parse(localStorage.getItem('carrinhoPizzaria')) || [];
let carrinhoAcai = JSON.parse(localStorage.getItem('carrinhoAcai')) || [];
let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];

let caixa = JSON.parse(localStorage.getItem('caixa')) || {
    status: 'fechado',
    dataAbertura: null,
    funcionario: null,
    fundoInicial: 0,
    movimentacoes: []
};

const PAINEL_SENHA = 'maria9342';

let dataSelecionada = new Date();
let mesCalendario = new Date();
let ultimoPedidoId = 0;

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    
    if (path.includes('pizzaria.html')) {
        inicializarPizzaria();
    } else if (path.includes('acai.html')) {
        inicializarAcai();
    } else if (path.includes('painel.html')) {
        verificarSessao();
    }
});

function inicializarPizzaria() {
    console.log('Inicializando pizzaria...');
    carregarOpcoesPizza();
    atualizarCarrinhoPizzaria();
    calcularTotalPizza();
    
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('saborPizza')) {
            limiteSabores();
        }
        if (e.target.id === 'tamanhoPizza' || e.target.id === 'bordaPizza' || e.target.id === 'bebida') {
            calcularTotalPizza();
        }
    });
}

function carregarOpcoesPizza() {
    if (typeof tamanhosPizza === 'undefined') {
        console.error('tamanhosPizza não definido!');
        return;
    }
    
    const selectTamanho = document.getElementById('tamanhoPizza');
    if (selectTamanho) {
        selectTamanho.innerHTML = '';
        tamanhosPizza.forEach((t, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `${t.nome} - R$ ${t.preco}`;
            selectTamanho.appendChild(option);
        });
    }
    
    const selectBorda = document.getElementById('bordaPizza');
    if (selectBorda && typeof bordas !== 'undefined') {
        selectBorda.innerHTML = '';
        bordas.forEach((b, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `${b.nome} - R$ ${b.preco}`;
            selectBorda.appendChild(option);
        });
    }
    
    const selectBebida = document.getElementById('bebida');
    if (selectBebida && typeof bebidas !== 'undefined') {
        selectBebida.innerHTML = '';
        bebidas.forEach((b, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `${b.nome} - R$ ${b.preco}`;
            selectBebida.appendChild(option);
        });
    }
    
    const divSabores = document.getElementById('saboresPizza');
    if (divSabores && typeof saboresPizza !== 'undefined') {
        divSabores.innerHTML = '';
        saboresPizza.forEach((sabor, index) => {
            const div = document.createElement('div');
            div.className = 'sabor-item';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'saborPizza';
            checkbox.value = index;
            checkbox.id = `sabor-${index}`;
            
            const nome = document.createElement('div');
            nome.className = 'sabor-nome';
            nome.textContent = sabor.nome;
            
            const descricao = document.createElement('div');
            descricao.className = 'sabor-descricao';
            descricao.textContent = sabor.descricao;
            
            const preco = document.createElement('div');
            preco.className = 'sabor-preco';
            preco.textContent = sabor.preco > 0 ? `+ R$ ${sabor.preco}` : 'Grátis';
            
            div.appendChild(checkbox);
            div.appendChild(nome);
            div.appendChild(descricao);
            div.appendChild(preco);
            
            div.addEventListener('click', function(e) {
                if (e.target !== checkbox) {
                    checkbox.checked = !checkbox.checked;
                    limiteSabores();
                }
            });
            
            divSabores.appendChild(div);
        });
    }
}

function calcularTotalPizza() {
    const selectTamanho = document.getElementById('tamanhoPizza');
    if (!selectTamanho || typeof tamanhosPizza === 'undefined') return 0;
    
    const tamanhoIndex = selectTamanho.value;
    const tamanho = tamanhosPizza[tamanhoIndex];
    const borda = bordas[document.getElementById('bordaPizza')?.value || 0];
    const bebida = bebidas[document.getElementById('bebida')?.value || 0];
    
    let total = tamanho.preco + borda.preco + bebida.preco;
    
    document.querySelectorAll('.saborPizza:checked').forEach(s => {
        total += saboresPizza[s.value].preco;
    });
    
    const totalSpan = document.getElementById('totalPizza');
    if (totalSpan) totalSpan.textContent = total;
    
    atualizarMaxSabores();
    return total;
}

function atualizarMaxSabores() {
    const selectTamanho = document.getElementById('tamanhoPizza');
    if (selectTamanho && typeof tamanhosPizza !== 'undefined') {
        const max = tamanhosPizza[selectTamanho.value].sabores;
        const maxSpan = document.getElementById('maxSabores');
        if (maxSpan) maxSpan.textContent = `max: ${max}`;
    }
}

function limiteSabores() {
    const selectTamanho = document.getElementById('tamanhoPizza');
    const limite = tamanhosPizza[selectTamanho.value].sabores;
    const selecionados = document.querySelectorAll('.saborPizza:checked');
    
    if (selecionados.length > limite) {
        mostrarNotificacao(`Máximo de ${limite} sabores!`, 'warning');
        selecionados[selecionados.length - 1].checked = false;
    }
    
    calcularTotalPizza();
}

function addPizza() {
    const tamanhoIndex = document.getElementById('tamanhoPizza').value;
    const bordaIndex = document.getElementById('bordaPizza').value;
    const bebidaIndex = document.getElementById('bebida').value;
    const sabores = document.querySelectorAll('.saborPizza:checked');
    
    if (sabores.length === 0) {
        mostrarNotificacao('Selecione pelo menos 1 sabor!', 'error');
        return;
    }
    
    const tamanho = tamanhosPizza[tamanhoIndex];
    const borda = bordas[bordaIndex];
    const bebida = bebidas[bebidaIndex];
    
    const listaSabores = [];
    let total = tamanho.preco + borda.preco + bebida.preco;
    
    sabores.forEach(s => {
        const sabor = saboresPizza[s.value];
        listaSabores.push(sabor.nome);
        total += sabor.preco;
    });
    
    carrinhoPizzaria.push({
        tipo: 'pizza',
        tamanho: tamanho.nome,
        sabores: listaSabores,
        borda: borda.nome,
        bebida: bebida.nome,
        preco: total,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('carrinhoPizzaria', JSON.stringify(carrinhoPizzaria));
    atualizarCarrinhoPizzaria();
    mostrarNotificacao('🍕 Pizza adicionada ao carrinho!', 'success');
    
    sabores.forEach(s => s.checked = false);
    calcularTotalPizza();
}

function atualizarCarrinhoPizzaria() {
    const container = document.getElementById('carrinhoPizzaria');
    if (!container) return;
    
    if (carrinhoPizzaria.length === 0) {
        container.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Carrinho vazio</p></div>';
        return;
    }
    
    let html = '';
    let total = 0;
    
    carrinhoPizzaria.forEach((item, index) => {
        total += item.preco;
        html += `
            <div class="cart-item">
                <button class="btn-remove" onclick="removerItemPizzaria(${index})">
                    <i class="fas fa-times"></i>
                </button>
                <div class="item-header">
                    <strong>🍕 Pizza ${item.tamanho}</strong>
                    <span class="item-price">R$ ${item.preco.toFixed(2)}</span>
                </div>
                <div class="item-details">
                    <p>Sabores: ${item.sabores.join(', ')}</p>
                    <p>Borda: ${item.borda}</p>
                    <p>Bebida: ${item.bebida}</p>
                </div>
            </div>
        `;
    });
    
    html += `<div class="cart-total">Total: R$ ${total.toFixed(2)}</div>`;
    container.innerHTML = html;
}

function removerItemPizzaria(index) {
    carrinhoPizzaria.splice(index, 1);
    localStorage.setItem('carrinhoPizzaria', JSON.stringify(carrinhoPizzaria));
    atualizarCarrinhoPizzaria();
    mostrarNotificacao('Item removido!', 'info');
}

function inicializarAcai() {
    console.log('Inicializando açaí...');
    carregarOpcoesAcai();
    atualizarCarrinhoAcai();
    contadorAcai();
    
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('acaiItem')) {
            contadorAcai();
        }
        if (e.target.id === 'tamanhoAcai') {
            contadorAcai();
        }
    });
}

function carregarOpcoesAcai() {
    const divAcompanhamentos = document.getElementById('acompanhamentos');
    const divAdicionais = document.getElementById('adicionaisExtras');
    
    if (!divAcompanhamentos) return;
    
    divAcompanhamentos.innerHTML = '';
    if (divAdicionais) divAdicionais.innerHTML = '';

    if (typeof acompanhamentosGratis !== 'undefined') {
        acompanhamentosGratis.forEach(item => {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'acaiItem';
            checkbox.value = 0;
            
            const span = document.createElement('span');
            span.innerHTML = `${item} <small class="gratis">(grátis)</small>`;
            
            label.appendChild(checkbox);
            label.appendChild(span);
            divAcompanhamentos.appendChild(label);
        });
    }
    
    if (typeof acompanhamentosComAcrescimo !== 'undefined') {
        acompanhamentosComAcrescimo.forEach(item => {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'acaiItem';
            checkbox.value = item.preco;
            
            const span = document.createElement('span');
            span.innerHTML = `${item.nome} <small>(+R$ ${item.preco})</small>`;
            
            label.appendChild(checkbox);
            label.appendChild(span);
            divAcompanhamentos.appendChild(label);
        });
    }
    
    if (divAdicionais && typeof adicionaisExtras !== 'undefined') {
        adicionaisExtras.forEach(item => {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'acaiItem';
            checkbox.value = item.preco;
            
            const span = document.createElement('span');
            span.innerHTML = `${item.nome} <small>(+R$ ${item.preco})</small>`;
            
            label.appendChild(checkbox);
            label.appendChild(span);
            divAdicionais.appendChild(label);
        });
    }
}

function calcularTotalAcai() {
    const selectTamanho = document.getElementById('tamanhoAcai');
    if (!selectTamanho) return 0;
    
    let total = Number(selectTamanho.value);
    
    document.querySelectorAll('.acaiItem:checked').forEach(i => {
        total += Number(i.value);
    });
    
    const totalSpan = document.getElementById('totalAcai');
    if (totalSpan) totalSpan.textContent = total;
    
    return total;
}

function contadorAcai() {
    const selectTamanho = document.getElementById('tamanhoAcai');
    if (!selectTamanho) return;
    
    const max = selectTamanho.options[selectTamanho.selectedIndex].dataset.max;
    const selecionados = document.querySelectorAll('.acaiItem:checked');
    
    const contador = document.getElementById('contadorAcai');
    if (contador) {
        contador.innerHTML = `<i class="fas fa-check-circle"></i> ${selecionados.length} / ${max} acompanhamentos`;
    }
    
    if (selecionados.length > max) {
        mostrarNotificacao(`Máximo de ${max} acompanhamentos!`, 'warning');
        selecionados[selecionados.length - 1].checked = false;
    }
    
    calcularTotalAcai();
}

function addAcai() {
    const selectTamanho = document.getElementById('tamanhoAcai');
    const itens = document.querySelectorAll('.acaiItem:checked');
    
    if (itens.length === 0) {
        mostrarNotificacao('Selecione pelo menos 1 acompanhamento!', 'error');
        return;
    }
    
    const listaItens = [];
    let total = Number(selectTamanho.value);
    
    itens.forEach(i => {
        listaItens.push(i.parentElement.innerText.trim());
        total += Number(i.value);
    });
    
    carrinhoAcai.push({
        tipo: 'acai',
        tamanho: selectTamanho.options[selectTamanho.selectedIndex].text,
        itens: listaItens,
        preco: total,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('carrinhoAcai', JSON.stringify(carrinhoAcai));
    atualizarCarrinhoAcai();
    mostrarNotificacao('🍧 Açaí adicionado ao carrinho!', 'success');
}

function atualizarCarrinhoAcai() {
    const container = document.getElementById('carrinhoAcai');
    if (!container) return;
    
    if (carrinhoAcai.length === 0) {
        container.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Carrinho vazio</p></div>';
        return;
    }
    
    let html = '';
    let total = 0;
    
    carrinhoAcai.forEach((item, index) => {
        total += item.preco;
        html += `
            <div class="cart-item">
                <button class="btn-remove" onclick="removerItemAcai(${index})">
                    <i class="fas fa-times"></i>
                </button>
                <div class="item-header">
                    <strong>🍧 Açaí ${item.tamanho}</strong>
                    <span class="item-price">R$ ${item.preco.toFixed(2)}</span>
                </div>
                <div class="item-details">
                    <p>Acompanhamentos: ${item.itens.join(', ')}</p>
                </div>
            </div>
        `;
    });
    
    html += `<div class="cart-total">Total: R$ ${total.toFixed(2)}</div>`;
    container.innerHTML = html;
}

function removerItemAcai(index) {
    carrinhoAcai.splice(index, 1);
    localStorage.setItem('carrinhoAcai', JSON.stringify(carrinhoAcai));
    atualizarCarrinhoAcai();
    mostrarNotificacao('Item removido!', 'info');
}

function verificarSessao() {
    const logado = sessionStorage.getItem('painelLogado');
    if (logado === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('painelContent').style.display = 'block';
        inicializarPainel();
    }
}

function verificarAcesso() {
    const senha = document.getElementById('senhaPainel').value;
    const errorDiv = document.getElementById('loginError');
    
    if (senha === PAINEL_SENHA) {
        sessionStorage.setItem('painelLogado', 'true');
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('painelContent').style.display = 'block';
        inicializarPainel();
    } else {
        errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Senha incorreta!';
        document.getElementById('senhaPainel').value = '';
    }
}

function sairPainel() {
    sessionStorage.removeItem('painelLogado');
    window.location.reload();
}

function alternarResumo() {
    const resumoContainer = document.getElementById('resumoContainer');
    const btnOcultar = document.getElementById('btnOcultar');
    
    if (resumoContainer.style.display === 'none') {
        resumoContainer.style.display = 'block';
        btnOcultar.innerHTML = '<i class="fas fa-eye-slash"></i> Ocultar Resumo';
        btnOcultar.classList.remove('oculto');
    } else {
        resumoContainer.style.display = 'none';
        btnOcultar.innerHTML = '<i class="fas fa-eye"></i> Mostrar Resumo';
        btnOcultar.classList.add('oculto');
    }
}
function abrirCaixaDialogo() {
    if (caixa.status === 'aberto') {
        mostrarNotificacao('Caixa já está aberto!', 'warning');
        return;
    }
    document.getElementById('modalAbrirCaixa').style.display = 'flex';
}

function fecharModalAbrirCaixa() {
    document.getElementById('modalAbrirCaixa').style.display = 'none';
}

function confirmarAbrirCaixa() {
    const funcionario = document.getElementById('funcionarioNome').value;
    const fundo = parseFloat(document.getElementById('fundoInicial').value) || 0;
    
    if (!funcionario) {
        mostrarNotificacao('Digite o nome do funcionário!', 'error');
        return;
    }
    
    caixa = {
        status: 'aberto',
        dataAbertura: new Date().toISOString(),
        funcionario: funcionario,
        fundoInicial: fundo,
        movimentacoes: []
    };
    
    localStorage.setItem('caixa', JSON.stringify(caixa));
    fecharModalAbrirCaixa();
    atualizarCaixaUI();
    mostrarNotificacao('✅ Caixa aberto com sucesso!', 'success');
}

function fecharCaixa() {
    if (caixa.status !== 'aberto') {
        mostrarNotificacao('Caixa já está fechado!', 'warning');
        return;
    }
    
    const pedidosHoje = pedidos.filter(p => 
        new Date(p.timestamp).toDateString() === new Date().toDateString() && 
        !p.pago
    );
    
    if (pedidosHoje.length > 0) {
        mostrarNotificacao('Existem pedidos pendentes!', 'warning');
        return;
    }
    
    document.getElementById('modalFecharCaixa').style.display = 'flex';
    atualizarResumoFechamento();
}

function fecharModalFecharCaixa() {
    document.getElementById('modalFecharCaixa').style.display = 'none';
}

function atualizarResumoFechamento() {
    const pedidosHoje = pedidos.filter(p => 
        new Date(p.timestamp).toDateString() === new Date().toDateString()
    );
    
    const pagamentos = {
        credito: 0,
        debito: 0,
        pix: 0,
        dinheiro: 0
    };
    
    pedidosHoje.forEach(p => {
        if (p.pagamento) {
            pagamentos[p.pagamento] += p.total;
        }
    });
    
    const totalVendas = Object.values(pagamentos).reduce((a, b) => a + b, 0);
    const totalEsperado = caixa.fundoInicial + totalVendas;
    
    const html = `
        <div class="resumo-linha">
            <span>Fundo Inicial:</span>
            <span>R$ ${caixa.fundoInicial.toFixed(2)}</span>
        </div>
        <div class="resumo-linha">
            <span>Vendas Crédito:</span>
            <span>R$ ${pagamentos.credito.toFixed(2)}</span>
        </div>
        <div class="resumo-linha">
            <span>Vendas Débito:</span>
            <span>R$ ${pagamentos.debito.toFixed(2)}</span>
        </div>
        <div class="resumo-linha">
            <span>Vendas PIX:</span>
            <span>R$ ${pagamentos.pix.toFixed(2)}</span>
        </div>
        <div class="resumo-linha">
            <span>Vendas Dinheiro:</span>
            <span>R$ ${pagamentos.dinheiro.toFixed(2)}</span>
        </div>
        <div class="resumo-linha total">
            <span>Total Esperado:</span>
            <span>R$ ${totalEsperado.toFixed(2)}</span>
        </div>
    `;
    
    document.getElementById('resumoFechamento').innerHTML = html;
}

function confirmarFecharCaixa() {
    const dinheiro = parseFloat(document.getElementById('valorDinheiro').value) || 0;
    const cartao = parseFloat(document.getElementById('valorCartao').value) || 0;
    const pix = parseFloat(document.getElementById('valorPix').value) || 0;
    
    const pedidosHoje = pedidos.filter(p => 
        new Date(p.timestamp).toDateString() === new Date().toDateString()
    );
    
    const vendasCalculadas = {
        credito: pedidosHoje.filter(p => p.pagamento === 'credito').reduce((a, b) => a + b.total, 0),
        debito: pedidosHoje.filter(p => p.pagamento === 'debito').reduce((a, b) => a + b.total, 0),
        pix: pedidosHoje.filter(p => p.pagamento === 'pix').reduce((a, b) => a + b.total, 0),
        dinheiro: pedidosHoje.filter(p => p.pagamento === 'dinheiro').reduce((a, b) => a + b.total, 0)
    };
    
    const diferenca = (dinheiro + cartao + pix) - 
        (vendasCalculadas.credito + vendasCalculadas.debito + vendasCalculadas.pix + vendasCalculadas.dinheiro + caixa.fundoInicial);
    
    caixa.movimentacoes.push({
        tipo: 'fechamento',
        data: new Date().toISOString(),
        valores: {
            dinheiro: dinheiro,
            cartao: cartao,
            pix: pix
        },
        diferenca: diferenca
    });
    
    caixa.status = 'fechado';
    localStorage.setItem('caixa', JSON.stringify(caixa));
    
    fecharModalFecharCaixa();
    atualizarCaixaUI();
    
    if (Math.abs(diferenca) > 0.01) {
        mostrarNotificacao(`⚠️ Diferença de R$ ${diferenca.toFixed(2)} no caixa!`, 'warning');
    } else {
        mostrarNotificacao('✅ Caixa fechado com sucesso!', 'success');
    }
    
    imprimirRelatorioFechamento(diferenca);
}

function atualizarCaixaUI() {
    const caixaStatus = document.getElementById('caixaStatus');
    const caixaResumo = document.getElementById('caixaResumo');
    
    if (!caixaStatus || !caixaResumo) return;
    
    if (caixa.status === 'aberto') {
        caixaStatus.textContent = 'Aberto';
        caixaStatus.className = 'caixa-status aberto';
        caixaResumo.style.display = 'flex';
        
        const dataAbertura = new Date(caixa.dataAbertura);
        document.getElementById('caixaAbertura').textContent = 
            dataAbertura.toLocaleTimeString();
        document.getElementById('caixaFuncionario').textContent = caixa.funcionario;
        document.getElementById('caixaFundo').textContent = 
            `R$ ${caixa.fundoInicial.toFixed(2)}`;
    } else {
        caixaStatus.textContent = 'Fechado';
        caixaStatus.className = 'caixa-status fechado';
        caixaResumo.style.display = 'none';
    }
}

function abrirCalendario() {
    gerarCalendario();
    document.getElementById('calendarioOverlay').style.display = 'flex';
}

function fecharCalendario() {
    document.getElementById('calendarioOverlay').style.display = 'none';
}

function alterarMes(direcao) {
    mesCalendario.setMonth(mesCalendario.getMonth() + direcao);
    gerarCalendario();
}

function gerarCalendario() {
    const meses = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    document.getElementById('mesAno').textContent = 
        `${meses[mesCalendario.getMonth()]} ${mesCalendario.getFullYear()}`;
    
    const primeiroDia = new Date(mesCalendario.getFullYear(), mesCalendario.getMonth(), 1);
    const ultimoDia = new Date(mesCalendario.getFullYear(), mesCalendario.getMonth() + 1, 0);
    
    let html = '';
    
    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    diasSemana.forEach(dia => {
        html += `<div class="dia-semana">${dia}</div>`;
    });
    
    for (let i = 0; i < primeiroDia.getDay(); i++) {
        html += '<div></div>';
    }
    
    for (let dia = 1; dia <= ultimoDia.getDate(); dia++) {
        const data = new Date(mesCalendario.getFullYear(), mesCalendario.getMonth(), dia);
        const dataStr = data.toDateString();
        const temVendas = pedidos.some(p => new Date(p.timestamp).toDateString() === dataStr);
        const isSelecionado = dataSelecionada.toDateString() === dataStr;
        
        html += `
            <div class="dia ${temVendas ? 'com-vendas' : 'sem-vendas'} ${isSelecionado ? 'selecionado' : ''}" 
                 onclick="selecionarData('${data.toISOString()}')">
                ${dia}
            </div>
        `;
    }
    
    document.getElementById('calendarioDias').innerHTML = html;
}

function selecionarData(dataISO) {
    dataSelecionada = new Date(dataISO);
    fecharCalendario();
    atualizarDataUI();
    atualizarPainel();
}

function alterarDia(direcao) {
    dataSelecionada.setDate(dataSelecionada.getDate() + direcao);
    atualizarDataUI();
    atualizarPainel();
}

function voltarParaHoje() {
    dataSelecionada = new Date();
    atualizarDataUI();
    atualizarPainel();
}

function atualizarDataUI() {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('dataSelecionada').textContent = 
        dataSelecionada.toLocaleDateString('pt-BR', options);
}

function inicializarPainel() {
    atualizarDataUI();
    atualizarCaixaUI();
    atualizarPainel();
    
    if (pedidos.length > 0) {
        ultimoPedidoId = pedidos[pedidos.length - 1].id;
    }
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            atualizarPainel(this.dataset.filter);
        });
    });
    
    setInterval(() => {
        const novosPedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        if (novosPedidos.length > pedidos.length) {
            const pedidosRecentes = novosPedidos.slice(pedidos.length);
            pedidos = novosPedidos;
            
            pedidosRecentes.forEach(p => {
                const elementos = document.querySelectorAll(`.pedido-card`);
                elementos.forEach(el => {
                    if (el.textContent.includes(`#${p.id.toString().slice(-6)}`)) {
                        el.classList.add('novo-pedido');
                        setTimeout(() => el.classList.remove('novo-pedido'), 2000);
                    }
                });
            });
            
            mostrarNotificacao(`${pedidosRecentes.length} novo(s) pedido(s)!`, 'success');
        }
        atualizarPainel();
    }, 2000);
}

function atualizarPainel(filtro = 'todos') {
    const container = document.getElementById('pedidosLista');
    if (!container) return;
    
    const dataStr = dataSelecionada.toDateString();
    let pedidosFiltrados = pedidos.filter(p => 
        new Date(p.timestamp).toDateString() === dataStr
    );
    
    const pagamentos = {
        credito: 0,
        debito: 0,
        pix: 0,
        dinheiro: 0
    };
    
    pedidosFiltrados.forEach(p => {
        if (p.pagamento) {
            pagamentos[p.pagamento] += p.total;
        }
    });
    
    document.getElementById('totalDia').textContent = 
        `R$ ${pedidosFiltrados.reduce((acc, p) => acc + p.total, 0).toFixed(2)}`;
    document.getElementById('totalCredito').textContent = 
        `R$ ${pagamentos.credito.toFixed(2)}`;
    document.getElementById('totalDebito').textContent = 
        `R$ ${pagamentos.debito.toFixed(2)}`;
    document.getElementById('totalPix').textContent = 
        `R$ ${pagamentos.pix.toFixed(2)}`;
    document.getElementById('totalDinheiro').textContent = 
        `R$ ${pagamentos.dinheiro.toFixed(2)}`;
    
    document.getElementById('totalPizzas').textContent = 
        pedidosFiltrados.filter(p => p.loja === 'pizzaria').length;
    document.getElementById('totalAcais').textContent = 
        pedidosFiltrados.filter(p => p.loja === 'acai').length;
    document.getElementById('totalPedidos').textContent = 
        pedidosFiltrados.length;
    
    if (filtro !== 'todos') {
        pedidosFiltrados = pedidosFiltrados.filter(p => p.loja === filtro);
    }
    
    if (pedidosFiltrados.length === 0) {
        container.innerHTML = '<div class="empty-cart"><i class="fas fa-clipboard-list"></i><p>Nenhum pedido nesta data</p></div>';
        return;
    }
    
    pedidosFiltrados.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    
    let html = '';
    pedidosFiltrados.forEach(pedido => {
        html += criarCardPedido(pedido);
    });
    
    container.innerHTML = html;
}

function criarCardPedido(pedido) {
    const data = new Date(pedido.timestamp);
    const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    let itensHtml = '';
    pedido.itens.forEach(item => {
        if (item.tipo === 'pizza') {
            itensHtml += `
                <p><i class="fas fa-pizza-slice"></i> Pizza ${item.tamanho}</p>
                <p style="margin-left: 20px;">Sabores: ${item.sabores.join(', ')}</p>
                <p style="margin-left: 20px;">Borda: ${item.borda}</p>
                <p style="margin-left: 20px;">Bebida: ${item.bebida}</p>
            `;
        } else {
            itensHtml += `
                <p><i class="fas fa-ice-cream"></i> Açaí ${item.tamanho}</p>
                <p style="margin-left: 20px;">Acompanhamentos: ${item.itens.join(', ')}</p>
            `;
        }
    });
    
    const pagamentoIcon = {
        credito: 'fa-credit-card',
        debito: 'fa-credit-card',
        pix: 'fa-qrcode',
        dinheiro: 'fa-money-bill-wave'
    }[pedido.pagamento] || 'fa-question-circle';
    
    return `
        <div class="pedido-card ${pedido.loja}" data-pedido-id="${pedido.id}">
            <div class="pedido-header">
                <span class="pedido-tipo ${pedido.loja}">
                    <i class="fas ${pedido.loja === 'pizzaria' ? 'fa-pizza-slice' : 'fa-ice-cream'}"></i>
                    Pedido #${pedido.id.toString().slice(-6)}
                </span>
                <span class="pedido-tempo">${hora}</span>
            </div>
            <div class="pedido-detalhes">
                ${itensHtml}
            </div>
            ${pedido.pagamento ? `
                <div class="pedido-pagamento">
                    <i class="fas ${pagamentoIcon}"></i>
                    ${pedido.pagamento.charAt(0).toUpperCase() + pedido.pagamento.slice(1)}
                </div>
            ` : ''}
            <div class="pedido-total">
                Total: R$ ${pedido.total.toFixed(2)}
            </div>
            <div class="pedido-actions">
                ${!pedido.pago ? `
                    <button class="btn-pagamento" onclick="abrirModalPagamento(${pedido.id})">
                        <i class="fas fa-money-bill-wave"></i> Registrar Pagamento
                    </button>
                ` : `
                    <button class="btn-print-comanda" onclick='imprimirComanda(${JSON.stringify(pedido)})'>
                        <i class="fas fa-print"></i> Imprimir
                    </button>
                `}
            </div>
        </div>
    `;
}

let pedidoAtual = null;

function abrirModalPagamento(pedidoId) {
    if (caixa.status !== 'aberto') {
        mostrarNotificacao('Caixa precisa estar aberto!', 'error');
        return;
    }
    
    pedidoAtual = pedidos.find(p => p.id === pedidoId);
    if (!pedidoAtual) return;
    
    document.getElementById('pedidoInfo').textContent = 
        `Pedido #${pedidoId.toString().slice(-6)} - R$ ${pedidoAtual.total.toFixed(2)}`;
    document.getElementById('modalPagamento').style.display = 'flex';
}

function fecharModalPagamento() {
    document.getElementById('modalPagamento').style.display = 'none';
    pedidoAtual = null;
}

function selecionarPagamento(tipo) {
    if (!pedidoAtual) return;
    
    pedidoAtual.pagamento = tipo;
    pedidoAtual.pago = true;
    pedidoAtual.dataPagamento = new Date().toISOString();
    
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    fecharModalPagamento();
    atualizarPainel();
    
    mostrarNotificacao(`✅ Pagamento registrado: ${tipo}`, 'success');
    
    imprimirComanda(pedidoAtual);
}

function finalizarPedido(loja) {
    let carrinho = loja === 'pizzaria' ? carrinhoPizzaria : carrinhoAcai;
    
    if (carrinho.length === 0) {
        mostrarNotificacao('Carrinho vazio!', 'error');
        return;
    }
    
    const pedido = {
        id: Date.now(),
        loja: loja,
        itens: [...carrinho],
        total: carrinho.reduce((acc, item) => acc + item.preco, 0),
        timestamp: new Date().toISOString(),
        pago: false
    };
    
    pedidos.push(pedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    
    if (loja === 'pizzaria') {
        carrinhoPizzaria = [];
        localStorage.setItem('carrinhoPizzaria', '[]');
        atualizarCarrinhoPizzaria();
    } else {
        carrinhoAcai = [];
        localStorage.setItem('carrinhoAcai', '[]');
        atualizarCarrinhoAcai();
    }
    
    mostrarNotificacao('✅ Pedido realizado com sucesso!', 'success');
}

function imprimirComanda(pedido) {
    const janelaImpressao = window.open('', '_blank');
    
    const data = new Date(pedido.timestamp);
    const dataFormatada = data.toLocaleDateString('pt-BR');
    const horaFormatada = data.toLocaleTimeString('pt-BR');
    
    let itensHtml = '';
    pedido.itens.forEach(item => {
        if (item.tipo === 'pizza') {
            itensHtml += `
                <tr>
                    <td>🍕 Pizza ${item.tamanho}</td>
                    <td style="text-align: right;">R$ ${item.preco.toFixed(2)}</td>
                </tr>
                <tr>
                    <td colspan="2" style="padding-left: 20px; color: #666; font-size: 12px;">
                        Sabores: ${item.sabores.join(', ')}<br>
                        Borda: ${item.borda}<br>
                        Bebida: ${item.bebida}
                    </td>
                </tr>
            `;
        } else {
            itensHtml += `
                <tr>
                    <td>🍧 Açaí ${item.tamanho}</td>
                    <td style="text-align: right;">R$ ${item.preco.toFixed(2)}</td>
                </tr>
                <tr>
                    <td colspan="2" style="padding-left: 20px; color: #666; font-size: 12px;">
                        Acompanhamentos: ${item.itens.join(', ')}
                    </td>
                </tr>
            `;
        }
    });
    
    const pagamentoIcon = {
        credito: '💳',
        debito: '💳',
        pix: '📱',
        dinheiro: '💵'
    }[pedido.pagamento] || '';
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Comanda - Pedido #${pedido.id.toString().slice(-6)}</title>
            <style>
                body {
                    font-family: 'Courier New', monospace;
                    margin: 0;
                    padding: 20px;
                    font-size: 14px;
                }
                .comanda {
                    max-width: 300px;
                    margin: 0 auto;
                    padding: 20px;
                    border: 2px dashed #000;
                    border-radius: 10px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    border-bottom: 2px dashed #000;
                }
                .header h1 {
                    font-size: 18px;
                    margin: 5px 0;
                    color: ${pedido.loja === 'pizzaria' ? '#e63946' : '#9d4edd'};
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 15px 0;
                }
                td {
                    padding: 5px 0;
                }
                .total {
                    margin-top: 15px;
                    padding-top: 10px;
                    border-top: 2px dashed #000;
                    text-align: right;
                    font-weight: bold;
                    font-size: 16px;
                }
                .pagamento {
                    margin-top: 10px;
                    padding: 10px;
                    background: #f0f0f0;
                    text-align: center;
                    font-weight: bold;
                }
                .footer {
                    margin-top: 20px;
                    text-align: center;
                    font-size: 12px;
                    color: #666;
                }
            </style>
        </head>
        <body>
            <div class="comanda">
                <div class="header">
                    <h1>${pedido.loja === 'pizzaria' ? 'DEL CAPO PIZZARIA' : 'EXPLOSÃO AÇAÍ'}</h1>
                    <p>Pedido #${pedido.id.toString().slice(-6)}</p>
                    <p>${dataFormatada} - ${horaFormatada}</p>
                </div>
                
                <table>
                    ${itensHtml}
                </table>
                
                <div class="total">
                    TOTAL: R$ ${pedido.total.toFixed(2)}
                </div>
                
                ${pedido.pagamento ? `
                    <div class="pagamento">
                        ${pagamentoIcon} Pagamento: ${pedido.pagamento.toUpperCase()}
                    </div>
                ` : ''}
                
                <div class="footer">
                    <p>Obrigado pela preferência!</p>
                    <p>Volte sempre 🎉</p>
                </div>
            </div>
            
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(function() { window.close(); }, 1000);
                }
            <\/script>
        </body>
        </html>
    `;
    
    janelaImpressao.document.write(html);
    janelaImpressao.document.close();
}

function imprimirRelatorioDia() {
    const pedidosHoje = pedidos.filter(p => 
        new Date(p.timestamp).toDateString() === dataSelecionada.toDateString()
    );
    
    if (pedidosHoje.length === 0) {
        mostrarNotificacao('Nenhum pedido para imprimir!', 'warning');
        return;
    }
    
    const janelaImpressao = window.open('', '_blank');
    
    const pagamentos = {
        credito: 0,
        debito: 0,
        pix: 0,
        dinheiro: 0
    };
    
    pedidosHoje.forEach(p => {
        if (p.pagamento) {
            pagamentos[p.pagamento] += p.total;
        }
    });
    
    const totalVendas = Object.values(pagamentos).reduce((a, b) => a + b, 0);
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Relatório do Dia</title>
            <style>
                body {
                    font-family: 'Courier New', monospace;
                    padding: 20px;
                }
                .relatorio {
                    max-width: 400px;
                    margin: 0 auto;
                }
                .header {
                    text-align: center;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #000;
                    padding-bottom: 10px;
                }
                .header h1 {
                    font-size: 20px;
                }
                .resumo {
                    margin: 20px 0;
                    padding: 15px;
                    border: 1px solid #000;
                }
                .resumo-item {
                    display: flex;
                    justify-content: space-between;
                    margin: 5px 0;
                }
                .total {
                    margin-top: 15px;
                    padding-top: 10px;
                    border-top: 2px solid #000;
                    font-weight: bold;
                    font-size: 18px;
                }
                .pedido-item {
                    margin: 10px 0;
                    padding: 10px;
                    border: 1px dashed #ccc;
                }
                .footer {
                    margin-top: 20px;
                    text-align: center;
                    border-top: 2px solid #000;
                    padding-top: 10px;
                }
            </style>
        </head>
        <body>
            <div class="relatorio">
                <div class="header">
                    <h1>RELATÓRIO DO DIA</h1>
                    <p>${dataSelecionada.toLocaleDateString('pt-BR')}</p>
                </div>
                
                <div class="resumo">
                    <h3>Resumo de Pagamentos:</h3>
                    <div class="resumo-item">
                        <span>💳 Crédito:</span>
                        <span>R$ ${pagamentos.credito.toFixed(2)}</span>
                    </div>
                    <div class="resumo-item">
                        <span>💳 Débito:</span>
                        <span>R$ ${pagamentos.debito.toFixed(2)}</span>
                    </div>
                    <div class="resumo-item">
                        <span>📱 PIX:</span>
                        <span>R$ ${pagamentos.pix.toFixed(2)}</span>
                    </div>
                    <div class="resumo-item">
                        <span>💵 Dinheiro:</span>
                        <span>R$ ${pagamentos.dinheiro.toFixed(2)}</span>
                    </div>
                    <div class="total">
                        <span>TOTAL:</span>
                        <span>R$ ${totalVendas.toFixed(2)}</span>
                    </div>
                </div>
                
                <h3>Pedidos do Dia:</h3>
                ${pedidosHoje.map(p => `
                    <div class="pedido-item">
                        <p><strong>Pedido #${p.id.toString().slice(-6)}</strong> - ${new Date(p.timestamp).toLocaleTimeString()}</p>
                        <p>Total: R$ ${p.total.toFixed(2)}</p>
                        ${p.pagamento ? `<p>Pagamento: ${p.pagamento.toUpperCase()}</p>` : ''}
                    </div>
                `).join('')}
                
                <div class="footer">
                    <p>Total de Pedidos: ${pedidosHoje.length}</p>
                </div>
            </div>
            
            <script>
                window.onload = function() {
                    window.print();
                }
            <\/script>
        </body>
        </html>
    `;
    
    janelaImpressao.document.write(html);
    janelaImpressao.document.close();
}

function imprimirRelatorioFechamento(diferenca) {
    const janelaImpressao = window.open('', '_blank');
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Fechamento de Caixa</title>
            <style>
                body {
                    font-family: 'Courier New', monospace;
                    padding: 20px;
                }
                .fechamento {
                    max-width: 350px;
                    margin: 0 auto;
                    border: 2px solid #000;
                    padding: 20px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #000;
                    padding-bottom: 10px;
                }
                .linha {
                    display: flex;
                    justify-content: space-between;
                    margin: 5px 0;
                }
                .total {
                    margin-top: 15px;
                    padding-top: 10px;
                    border-top: 2px solid #000;
                    font-weight: bold;
                }
                .diferenca {
                    margin-top: 10px;
                    padding: 10px;
                    background: ${Math.abs(diferenca) > 0.01 ? '#ffeeee' : '#eeffee'};
                    text-align: center;
                }
                .footer {
                    margin-top: 20px;
                    text-align: center;
                    font-size: 12px;
                }
            </style>
        </head>
        <body>
            <div class="fechamento">
                <div class="header">
                    <h2>FECHAMENTO DE CAIXA</h2>
                    <p>${new Date().toLocaleDateString('pt-BR')}</p>
                    <p>${new Date().toLocaleTimeString()}</p>
                </div>
                
                <div class="linha">
                    <span>Funcionário:</span>
                    <span>${caixa.funcionario}</span>
                </div>
                <div class="linha">
                    <span>Fundo Inicial:</span>
                    <span>R$ ${caixa.fundoInicial.toFixed(2)}</span>
                </div>
                
                <div class="total">
                    <div class="linha">
                        <span>Diferença:</span>
                        <span>R$ ${diferenca.toFixed(2)}</span>
                    </div>
                </div>
                
                <div class="diferenca">
                    ${Math.abs(diferenca) > 0.01 ? 
                        '⚠️ ATENÇÃO: Diferença no caixa!' : 
                        '✅ Caixa fechado corretamente!'}
                </div>
                
                <div class="footer">
                    <p>Assinatura: __________________________</p>
                </div>
            </div>
            
            <script>
                window.onload = function() {
                    window.print();
                }
            <\/script>
        </body>
        </html>
    `;
    
    janelaImpressao.document.write(html);
    janelaImpressao.document.close();
}

function mostrarNotificacao(mensagem, tipo = 'info') {
    const notificacoesAntigas = document.querySelectorAll('.notification');
    notificacoesAntigas.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${tipo}`;
    notification.innerHTML = `
        <i class="fas ${tipo === 'success' ? 'fa-check-circle' : 
                          tipo === 'error' ? 'fa-exclamation-circle' : 
                          tipo === 'warning' ? 'fa-exclamation-triangle' : 
                          'fa-info-circle'}"></i>
        <span>${mensagem}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}