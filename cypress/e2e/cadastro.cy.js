describe('Testes do Formulário de Cadastro', () => {
  
  beforeEach(() => {
    cy.visit('./cadastro.html');
  });

  it('Deve exibir mensagens de erro ao tentar cadastrar com campos vazios', () => {
    cy.get('#btn-cadastrar').click();
    cy.wait(100);
    
    cy.get('#erro-nome').should('be.visible');
    cy.get('#erro-email').should('be.visible');
    cy.get('#erro-data').should('be.visible');
    cy.get('#erro-cpf').should('be.visible');
    cy.get('#erro-senha').should('be.visible');
    cy.get('#erro-confirmar').should('be.visible');
    cy.get('#erro-cidade').should('be.visible');
    cy.get('#erro-estado').should('be.visible');
    cy.get('#erro-termos').should('be.visible');
    
    cy.get('#mensagem-resultado')
      .should('be.visible')
      .and('have.text', '❌ Preencha todos os campos obrigatórios corretamente');
  });

  it('Deve validar o campo de email com formato inválido', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('email-invalido');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-email').should('be.visible');
  });

  it('Deve validar senha com menos de 8 caracteres', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('1234567');
    cy.get('#confirmar-senha').type('1234567');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-senha').should('be.visible');
  });

  it('Deve validar se as senhas não coincidem', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('87654321');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-confirmar').should('be.visible');
  });

  it('Deve validar CPF com menos de 11 dígitos', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('1234567890');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-cpf').should('be.visible');
  });

  it('Deve validar CPF com letras (inválido)', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('abcdefghijk');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-cpf').should('be.visible');
  });

  it('Deve validar data de nascimento vazia - CORRIGIDO', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    
    // Método 1: Usando invoke para definir valor vazio
    cy.get('#data-nascimento').invoke('val', '');
    
    // Método 2: Alternativa - selecionar e apagar
    // cy.get('#data-nascimento').type('{selectall}{backspace}');
    
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-data').should('be.visible');
  });

  it('Deve validar cidade vazia', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').clear();
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-cidade').should('be.visible');
  });

  it('Deve validar estado não selecionado', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select(''); // Seleciona a opção vazia
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-estado').should('be.visible');
  });

  it('Deve validar termos não aceitos', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    // Não marca os termos
    cy.get('#btn-cadastrar').click();
    
    cy.wait(100);
    cy.get('#erro-termos').should('be.visible');
  });

  it('Deve cadastrar com sucesso quando todos os campos estão preenchidos corretamente', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#telefone').type('11999999999');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#endereco').type('Rua das Flores, 123');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#genero').select('masculino');
    cy.get('#termos').check();
    cy.get('#newsletter').check();
    cy.get('#btn-cadastrar').click();
    
    cy.get('#mensagem-resultado')
      .should('be.visible')
      .and('have.text', '✔ Cadastro realizado com sucesso!');
    
    cy.wait(2000);
    cy.url().should('include', 'dashboard.html');
  });

  it('Deve preencher todos os campos e verificar os valores', () => {
    const dados = {
      nome: 'Maria Oliveira',
      email: 'maria@email.com',
      telefone: '11988888888',
      dataNasc: '1985-05-15',
      cpf: '98765432100',
      senha: 'Senha@2024',
      confirmar: 'Senha@2024',
      endereco: 'Av. Paulista, 1000',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      genero: 'feminino'
    };
    
    cy.get('#nome').type(dados.nome).should('have.value', dados.nome);
    cy.get('#email').type(dados.email).should('have.value', dados.email);
    cy.get('#telefone').type(dados.telefone).should('have.value', dados.telefone);
    cy.get('#data-nascimento').type(dados.dataNasc).should('have.value', dados.dataNasc);
    cy.get('#cpf').type(dados.cpf).should('have.value', dados.cpf);
    cy.get('#senha').type(dados.senha);
    cy.get('#confirmar-senha').type(dados.confirmar);
    cy.get('#endereco').type(dados.endereco).should('have.value', dados.endereco);
    cy.get('#cidade').type(dados.cidade).should('have.value', dados.cidade);
    cy.get('#estado').select(dados.estado).should('have.value', dados.estado);
    cy.get('#genero').select(dados.genero).should('have.value', dados.genero);
    cy.get('#termos').check().should('be.checked');
    cy.get('#newsletter').check().should('be.checked');
  });

  it('Deve cadastrar sem telefone (campo opcional)', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.get('#mensagem-resultado')
      .should('be.visible')
      .and('have.text', '✔ Cadastro realizado com sucesso!');
  });

  it('Deve cadastrar sem endereço (campo opcional)', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#genero').select('masculino');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.get('#mensagem-resultado')
      .should('be.visible')
      .and('have.text', '✔ Cadastro realizado com sucesso!');
  });

  it('Deve cadastrar sem gênero (campo opcional)', () => {
    cy.get('#nome').type('João Silva');
    cy.get('#email').type('joao@email.com');
    cy.get('#data-nascimento').type('1990-01-01');
    cy.get('#cpf').type('12345678901');
    cy.get('#senha').type('12345678');
    cy.get('#confirmar-senha').type('12345678');
    cy.get('#cidade').type('São Paulo');
    cy.get('#estado').select('SP');
    cy.get('#termos').check();
    cy.get('#btn-cadastrar').click();
    
    cy.get('#mensagem-resultado')
      .should('be.visible')
      .and('have.text', '✔ Cadastro realizado com sucesso!');
  });
});