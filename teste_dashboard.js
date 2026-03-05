const { Builder, Browser, By, until, Key } = require('selenium-webdriver');

const testarDashboard = async () => {
    let driver = await new Builder().forBrowser(Browser.CHROME).build();

    try {
        await driver.get('http://localhost:8100/dashboard');
        await driver.manage().window().maximize();

        // 1. Localiza o input de data (Usando a classe específica do seu HTML)
        let inputData = await driver.wait(until.elementLocated(By.css('input.custom-date-input')), 10000);

        // --- MÉTODO 1: DIGITANDO 10/12/2025 ---
        await inputData.click();
        await inputData.sendKeys('10122025'); 
        console.log("Data 10/12/2025 inserida via teclado.");
        await driver.sleep(2000); 

        // --- MÉTODO 2: "CLICANDO" NO CALENDÁRIO (03/12/2025) ---
        // Como o calendário visual é do Sistema Operacional e não do HTML,
        // usamos o driver para injetar a data e disparar o (change) do Angular.
        console.log("Simulando escolha do dia 03/12/2025 via calendário...");
        await driver.executeScript(`
            let input = arguments[0];
            input.value = '2025-12-03'; // Formato YYYY-MM-DD que o input date aceita
            input.dispatchEvent(new Event('change')); // Dispara o seu filtrarPorData()
        `, inputData);
        
        await driver.sleep(2000); // Pausa para você ver os dados atualizando na tela

        // --- NAVEGAÇÃO: ANTERIOR ---
        console.log("Tentando clicar nos botões de navegação...");
        // Usamos "." no lugar de "text()" para encontrar a palavra mesmo com o <ion-icon> junto
        let btnAnterior = await driver.wait(until.elementLocated(By.xpath("//button[contains(., 'Anterior')]")), 5000);
        await btnAnterior.click();
        console.log("Clicou em Anterior.");
        await driver.sleep(1000);

        // --- NAVEGAÇÃO: PRÓXIMO ---
        let btnProximo = await driver.wait(until.elementLocated(By.xpath("//button[contains(., 'Próximo')]")), 5000); 
        await btnProximo.click();
        console.log("Clicou em Próximo.");

        // --- 4. TESTE DE STRESS ---
        // Vamos testar o stress nos botões de navegação, já que clicar no calendário nativo não dá.
        console.log("Iniciando teste de cliques múltiplos nos botões...");
        for(let i = 0; i < 5; i++) {
            await btnAnterior.click();
            await driver.sleep(200); // Intervalo curtinho
        }
        console.log("Teste de stress finalizado com sucesso.");

    } catch (error) {
        console.error("ERRO NO TESTE:", error.message);
    } finally {
        await driver.sleep(5000); // pausa de 5 segundos
        await driver.quit(); // Use apenas quit() para fechar e limpar a memória.
    }
};

testarDashboard();