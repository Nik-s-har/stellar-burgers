describe('Конструктор бургера', () => {
  beforeEach(() => {
    window.localStorage.setItem('refreshtoken', JSON.stringify('refresh-test'));
    cy.setCookie('accessToken', 'access-test');
    cy.intercept('GET', '/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('GET', '/api/auth/user', { fixture: 'user.json' });
    cy.intercept('POST', '/api/orders', { fixture: 'order.json' });
    cy.viewport(1300, 800);
    cy.visit('/');
    cy.wait('@getIngredients');
  });
  describe('Добавление ингредиентов в бургер', () => {
    it('Добавление булки', () => {
      cy.get('[data-cy="1"]').find('button').click();
      cy.get('[data-cy=Constructor]')
        .contains('Краторная булка N-200i (верх)')
        .should('exist');
      cy.get('[data-cy="Constructor"]')
        .contains('Краторная булка N-200i (низ)')
        .should('exist');
    });
    it('Добавление начинки', () => {
      cy.get('[data-cy="2"]').find('button').click();
      cy.get('[data-cy="Constructor"]')
        .find('li')
        .first()
        .contains('Биокотлета из марсианской Магнолии')
        .should('exist');
    });
  });
  describe('Работа с модальным окном', () => {
    beforeEach(() => {
      cy.get('[data-cy="2"]').find('a').click();
    });
    it('Открытие модального окна', () => {
      cy.url().should('include', '/ingredients/2');
      cy.get('#modals')
        .find('.text_type_main-medium')
        .should('contain.text', 'Биокотлета из марсианской Магнолии');
    });
    it('Закрытие модального окна по клику на кнопку', () => {
      cy.get('#modals').find('div').first().find('button').click();
      cy.get('#modals').find('div').should('have.length', 0);
    });
    it('Закрытие модального окна по клику на оверлей', () => {
      cy.get('[data-cy="overlay"]').click({ force: true });
      cy.get('#modals').find('div').should('have.length', 0);
    });
    it('Закрытие модального окна по клавише ESC', () => {
      cy.get('#modals').should('be.visible');
      cy.get('body').type('{esc}', { force: true });
      cy.get('#modals').should('not.visible');
    });
  });
  describe('Оформление заказа', () => {
    it('Оформление заказа', () => {
      cy.get('[data-cy="1"]').find('button').click();
      cy.get('[data-cy="2"]').find('button').click();
      cy.get('[data-cy="Constructor"]').contains('Оформить заказ').click();
      cy.get('#modals').contains('100').should('exist');
      cy.get('[data-cy="overlay"]').click({ force: true });
      cy.get('#modals').find('div').should('have.length', 0);
      cy.get('[data-cy="Constructor"]')
        .contains('Выберите булки')
        .should('exist');
      cy.get('[data-cy="Constructor"]')
        .contains('Выберите начинку')
        .should('exist');
    });
  });
  afterEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });
});
