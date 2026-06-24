describe('Testes de Navegação entre Páginas', () => {
  
  it('Deve navegar da página inicial para o cadastro', () => {
    cy.visit('./index.html');
    cy.get('a[href="cadastro.html"]').click();
    cy.url().should('include', 'cadastro.html');
    cy.get('h2').should('contain', 'Cadastro de Usuário');
  });

  it('Deve navegar da página inicial para o login', () => {
    cy.visit('./index.html');
    cy.get('a[href="login.html"]').click();
    cy.url().should('include', 'login.html');
    cy.get('h2').should('contain', 'Login');
  });

  it('Deve voltar ao início usando o link de voltar no cadastro', () => {
    cy.visit('./cadastro.html');
    cy.get('.link-voltar').click();
    cy.url().should('include', 'index.html');
  });

  it('Deve voltar ao início usando o link de voltar no login', () => {
    cy.visit('./login.html');
    cy.get('.login-link-voltar').click();
    cy.url().should('include', 'index.html');
  });

  it('Deve fazer login com sucesso e ir para dashboard', () => {
    cy.visit('./login.html');
    cy.get('#login-email').type('teste@email.com');
    cy.get('#login-senha').type('12345678');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '✔ Login realizado com sucesso! Redirecionando...');
    
    cy.wait(1500);
    cy.url().should('include', 'dashboard.html');
  });

  it('Deve exibir erro ao tentar login com dados incorretos', () => {
    cy.visit('./login.html');
    cy.get('#login-email').type('errado@email.com');
    cy.get('#login-senha').type('senhaerrada');
    cy.get('#btn-login').click();
    
    cy.get('#mensagem-login')
      .should('be.visible')
      .and('have.text', '❌ E-mail ou senha incorretos.');
  });

  it('Deve navegar do login para o cadastro via link de voltar', () => {
    cy.visit('./login.html');
    cy.get('.login-link-voltar').click();
    cy.url().should('include', 'index.html');
    cy.get('a[href="cadastro.html"]').click();
    cy.url().should('include', 'cadastro.html');
  });

  it('Deve navegar do cadastro para o login via link de voltar', () => {
    cy.visit('./cadastro.html');
    cy.get('.link-voltar').click();
    cy.url().should('include', 'index.html');
    cy.get('a[href="login.html"]').click();
    cy.url().should('include', 'login.html');
  });

  it('Deve verificar o título da página inicial', () => {
    cy.visit('./index.html');
    cy.get('h1').should('contain', 'Bem-vindo ao Sistema');
    cy.get('p').should('contain', 'Faça seu cadastro ou acesse sua conta');
  });

  it('Deve verificar os botões na página inicial', () => {
    cy.visit('./index.html');
    cy.get('.btn-primary').should('contain', 'Cadastrar');
    cy.get('.btn-secondary').should('contain', 'Login');
  });
});