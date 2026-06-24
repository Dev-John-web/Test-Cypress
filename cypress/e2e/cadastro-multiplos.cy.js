describe('Testes de Cadastro com Múltiplos Usuários', () => {
  
  const usuarios = [
    {
      nome: 'Alexsander Ventura',
      email: 'alexsander@mastersoftware.com',
      telefone: '11999990001',
      dataNasc: '1985-03-15',
      cpf: '12345678901',
      senha: 'Senha123@',
      endereco: 'Rua A, 123',
      cidade: 'São Paulo',
      estado: 'SP',
      genero: 'masculino'
    },
    {
      nome: 'Maria Fernanda Santos',
      email: 'maria.fernanda@petrobras.com',
      telefone: '11988880002',
      dataNasc: '1990-07-22',
      cpf: '98765432100',
      senha: 'Maria@2024',
      endereco: 'Av. Brasil, 456',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      genero: 'feminino'
    },
    {
      nome: 'Carlos Alberto Pereira',
      email: 'carlos.pereira@outlook.com',
      telefone: '11977770003',
      dataNasc: '1978-11-30',
      cpf: '45678912345',
      senha: 'Carlos@2024',
      endereco: 'Rua das Flores, 789',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      genero: 'masculino'
    },
    {
      nome: 'Ana Carolina Lima',
      email: 'ana.lima@gmail.com',
      telefone: '11966660004',
      dataNasc: '1995-09-05',
      cpf: '78912345678',
      senha: 'Ana@2024',
      endereco: 'Alameda Santos, 1000',
      cidade: 'Curitiba',
      estado: 'PR',
      genero: 'feminino'
    },
    {
      nome: 'Roberto Carlos Silva',
      email: 'roberto.silva@lncc.com.br',
      telefone: '11955550005',
      dataNasc: '1982-12-12',
      cpf: '32165498700',
      senha: 'Roberto@2024',
      endereco: 'Rua da Paz, 200',
      cidade: 'Porto Alegre',
      estado: 'RS',
      genero: 'masculino'
    }
  ];

  usuarios.forEach((usuario, index) => {
    it(`Deve cadastrar o usuário ${index + 1}: ${usuario.nome}`, () => {
      cy.visit('./cadastro.html');
      
      // Preenche todos os campos
      cy.get('#nome').type(usuario.nome);
      cy.get('#email').type(usuario.email);
      cy.get('#telefone').type(usuario.telefone);
      cy.get('#data-nascimento').type(usuario.dataNasc);
      cy.get('#cpf').type(usuario.cpf);
      cy.get('#senha').type(usuario.senha);
      cy.get('#confirmar-senha').type(usuario.senha);
      cy.get('#endereco').type(usuario.endereco);
      cy.get('#cidade').type(usuario.cidade);
      cy.get('#estado').select(usuario.estado);
      cy.get('#genero').select(usuario.genero);
      cy.get('#termos').check();
      cy.get('#newsletter').check();
      
      // Submete o formulário
      cy.get('#btn-cadastrar').click();
      
      // Verifica mensagem de sucesso
      cy.get('#mensagem-resultado')
        .should('be.visible')
        .and('have.text', '✔ Cadastro realizado com sucesso!');
      
      // Aguarda redirecionamento
      cy.wait(2000);
      cy.url().should('include', 'dashboard.html');
    });
  });
});