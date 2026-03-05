const { Builder, Browser, By, Key, ultil } = require('selenium-webdriver');


const iniciarTeste = async () =>{
  let driver = await new Builder().forBrowser(Browser.CHROME).build();

  
    await driver.get('https://http.cat');
    const urls = await driver.findElements(By.css('li a')); //pega os "a" que estção dentro de "li" - css seleciona os elementos do html
    console.log(urls.length); 

    const hrefs = [];

    for(var elemento of urls){ 
      var url = await elemento.getAttribute('href'); //pega o atributo href dentro do "a" e salva em url
      hrefs.push(url); //adiciona a url dentro do href
    }

    console.log(hrefs);

    for(var href of hrefs){ 
      await driver.get(href); //mostra todas as urls dentro de href
      var descricao = await driver.findElement(By.css('div.max-w-3xl')).getText() //cria uma variavel e pega a classe padrao dentro das ulrs com o texto dentro delas
      console.log(descricao)
    }


    await driver.close();
  
}

iniciarTeste();
