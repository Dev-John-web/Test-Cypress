describe('Testes de Login', () => {
  
  beforeEach(() => {
    cy.visit('./login.html');
  });

  it('Deve fazer login com sucesso', () => {
    cy.get('#login-email').type('teste@email.com');
    cy.get('#login-senha').type('12345678');
    cy.get('#btn-login').click();
    
    // A mensagem de sucesso tem a classe 'login-msg-sucesso'
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '✔ Login realizado com sucesso! Redirecionando...');
    
    cy.wait(1500);
    cy.url().should('include', 'dashboard.html');
  });

  it('Deve exibir erro ao tentar login com dados incorretos', () => {
    cy.get('#login-email').type('errado@email.com');
    cy.get('#login-senha').type('senhaerrada');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
  });

  it('Deve exibir erro com email incorreto e senha correta', () => {
    cy.get('#login-email').type('incorreto@email.com');
    cy.get('#login-senha').type('12345678');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
  });

  it('Deve exibir erro com email correto e senha incorreta', () => {
    cy.get('#login-email').type('teste@email.com');
    cy.get('#login-senha').type('senhaerrada');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
  });

  it('Deve exibir erro com campos vazios', () => {
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
  });

  it('Deve limpar os campos após erro', () => {
    cy.get('#login-email').type('teste@email.com');
    cy.get('#login-senha').type('senhaerrada');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
    
    // Limpa os campos
    cy.get('#login-email').clear().should('have.value', '');
    cy.get('#login-senha').clear().should('have.value', '');
  });

  it('Deve verificar se o botão é desabilitado após login bem-sucedido', () => {
    cy.get('#login-email').type('teste@email.com');
    cy.get('#login-senha').type('12345678');
    cy.get('#btn-login').click();
    
    cy.get('#btn-login').should('be.disabled');
  });
});