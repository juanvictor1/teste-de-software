const {validarLogin} = require("./auth");

test("não deve aceitar email incorreto", ()=>{
    const resultado = validarLogin("outro@email.com", "123456");
    expect(resultado).toBe("Email ou senha inválidos");
})

test("deve aceitar email", ()=>{
    const resultado = validarLogin("admin@email.com", "123456");
    expect(resultado).toBe("Login realizado com sucesso");
})

test("não deve aceitar senha incorreta", ()=>{
    const resultado = validarLogin("admin@email.com", "123450");
    expect(resultado).toBe("Email ou senha inválidos");
})

test("deve retornar campos obrigatorios", ()=>{
    const resultado = validarLogin("", "");
    expect(resultado).toBe("Campos obrigatórios");
})

test("deve retornar senha muito curta", ()=>{
    const resultado = validarLogin("admin@email.com", "123");
    expect(resultado).toBe("Senha muito curta");
})