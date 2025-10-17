describe('Criando um novo herói', () => {
  // Mapeamento dos seletores utilizados nos testes
  const selectorsList = {
    conectButton: ".items-center.undefined",
    useremailField: "[name='email']",
    passwordField: "[name='password']",
    remembercheckbox: "[type='checkbox']", 
    loginButton: ".undefined.w-full",
    onboardingDialog: "[src='/images/cyheroes-logo.svg']",
    createHeroButton: "[href='/heroes/new']",
    heroNameField: "[name='name']",
    heroPriceField: "[name='price']",
    heroFansField: "[name='fans']",
    heroSavesField: "[name='saves']",
    heroPowerField: "[name='powers']", 
    heroAvatar: "[data-cy='avatarFile']",
    submitButton: ".relative button", 
  }

  beforeEach(() => {
    cy.visit('http://localhost:3000/signup')
  })

  it('Create Heroes - Success', () => { 
    // Primeiro faz o login
    cy.get(selectorsList.conectButton).click()
    cy.get(selectorsList.useremailField).type('admin@test.com')
    cy.get(selectorsList.passwordField).type('test123')
    cy.get(selectorsList.loginButton).click()
    
    // Aguarda o login ser bem-sucedido
    cy.get(selectorsList.onboardingDialog).should('be.visible')
    
    // Agora cria o herói
    cy.get(selectorsList.createHeroButton).click()
    cy.get(selectorsList.heroNameField).type('Trinity')
    cy.get(selectorsList.heroPriceField).type('1000')
    cy.get(selectorsList.heroFansField).type('5000')
    cy.get(selectorsList.heroSavesField).type('3000')
    
    // Preencher poder - tentativa com fallback
    cy.get(selectorsList.heroPowerField).then(($field) => {
      const tagName = $field[0].tagName.toLowerCase()
      
      if (tagName === 'select') {
        // Se for um select tradicional
        cy.wrap($field).select('Mind Control')
      } else if (tagName === 'input') {
        // Se for um input
        cy.wrap($field).type('Mind Control', { force: true })
      } else {
        // Para componentes customizados
        cy.wrap($field).click()
        cy.contains('Mind Control').click({ force: true })
      }
    })
    
    // Usando selectFile nativo do Cypress para fazer upload da imagem
    cy.get(selectorsList.heroAvatar).selectFile('cypress/fixtures/avatar.jpg', { action: 'select' })
    
    // Submeter formulário
    cy.get(selectorsList.submitButton).click()
    
    // Verificar se o herói foi criado com sucesso
    cy.contains('Trinity').should('be.visible')
  })
})